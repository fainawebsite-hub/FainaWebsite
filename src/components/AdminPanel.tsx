"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  type CmsSession,
  type DbGalleryImage,
  type DbMenuCategory,
  type DbMenuItem,
  cmsDelete,
  cmsInsert,
  cmsSelect,
  cmsUpdate,
  signIn,
  signUp,
  uploadGalleryImage,
  deleteGalleryAsset,
} from "@/lib/supabase-api";

const SESSION_KEY = "faina-cms-session";
const ADMIN_EMAILS = ["fainawebsite@gmail.com", "restaurantefaina@gmail.com"] as const;
const DEFAULT_ADMIN_EMAIL = ADMIN_EMAILS[0];

type FeedbackState = {
  type: "loading" | "success" | "error";
  text: string;
};

type ConfirmState = {
  title: string;
  text: string;
  confirmLabel: string;
  action: () => void;
};

export function AdminPanel() {
  const [session, setSession] = useState<CmsSession | null>(null);
  const [email, setEmail] = useState<string>(DEFAULT_ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<"menu" | "gallery">("menu");
  const [categories, setCategories] = useState<DbMenuCategory[]>([]);
  const [items, setItems] = useState<DbMenuItem[]>([]);
  const [gallery, setGallery] = useState<DbGalleryImage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmState | null>(null);

  const token = session?.access_token ?? "";

  const startFeedback = (text: string) => setFeedback({ type: "loading", text });

  const finishFeedback = (text: string) => {
    setFeedback({ type: "success", text });
    window.setTimeout(() => setFeedback(null), 1400);
  };

  const failFeedback = (error: unknown, fallback: string) => {
    const text = error instanceof Error ? error.message : fallback;
    setFeedback({ type: "error", text });
    window.setTimeout(() => setFeedback(null), 2600);
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) setSession(JSON.parse(stored));
    } catch {}
  }, []);

  const loadData = async (accessToken = token) => {
    if (!accessToken) return;
    const [cats, menuItems, galleryItems] = await Promise.all([
      cmsSelect<DbMenuCategory[]>("menu_categories", accessToken, "select=*&order=sort_order.asc"),
      cmsSelect<DbMenuItem[]>("menu_items", accessToken, "select=*&order=sort_order.asc"),
      cmsSelect<DbGalleryImage[]>("gallery_images", accessToken, "select=*&order=sort_order.asc"),
    ]);
    setCategories(cats);
    setItems(menuItems);
    setGallery(galleryItems);
    setSelectedCategory((current) => current || cats[0]?.id || "");
  };

  useEffect(() => {
    if (!token) return;
    loadData().catch((error) => {
      setMessage(error instanceof Error ? error.message : "Não foi possível carregar o CMS.");
      localStorage.removeItem(SESSION_KEY);
      setSession(null);
    });
  }, [token]);

  const doAuth = async () => {
    setBusy(true);
    setMessage("");
    startFeedback(authMode === "signin" ? "A iniciar sessão..." : "A criar acesso...");
    try {
      if (!ADMIN_EMAILS.includes(email.trim().toLowerCase() as (typeof ADMIN_EMAILS)[number])) {
        throw new Error("Este email não está autorizado para gerir o website.");
      }

      if (authMode === "signup") {
        const result = await signUp(email.trim(), password);
        if (result.session) {
          localStorage.setItem(SESSION_KEY, JSON.stringify(result.session));
          setSession(result.session);
          setMessage("");
          finishFeedback("Acesso criado com sucesso.");
        } else {
          setMessage("Acesso criado. Confirme o email recebido e depois entre aqui.");
          setFeedback(null);
          setAuthMode("signin");
        }
      } else {
        const result = await signIn(email.trim(), password);
        localStorage.setItem(SESSION_KEY, JSON.stringify(result));
        setSession(result);
        finishFeedback("Sessão iniciada.");
      }
    } catch (error) {
      const text = error instanceof Error ? error.message : "Não foi possível autenticar.";
      setMessage(text);
      failFeedback(error, "Não foi possível autenticar.");
    } finally {
      setBusy(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setPassword("");
    setMessage("");
  };

  const categoryItems = useMemo(
    () => items.filter((item) => item.category_id === selectedCategory).sort((a, b) => a.sort_order - b.sort_order),
    [items, selectedCategory],
  );

  const saveCategory = async (category: DbMenuCategory) => {
    setBusy(true);
    startFeedback("A guardar categoria...");
    try {
      await cmsUpdate("menu_categories", category.id, token, {
        name_pt: category.name_pt,
        name_en: category.name_en,
        intro_pt: category.intro_pt,
        intro_en: category.intro_en,
        availability_pt: category.availability_pt,
        availability_en: category.availability_en,
        is_active: category.is_active,
      });
      setMessage("");
      finishFeedback("Categoria guardada.");
    } catch (error) {
      failFeedback(error, "Erro ao guardar a categoria.");
    } finally {
      setBusy(false);
    }
  };

  const saveItem = async (item: DbMenuItem) => {
    setBusy(true);
    startFeedback("A guardar prato...");
    try {
      await cmsUpdate("menu_items", item.id, token, {
        name_pt: item.name_pt,
        name_en: item.name_en,
        price: item.price,
        is_active: item.is_active,
        sort_order: item.sort_order,
      });
      setMessage("");
      finishFeedback("Prato guardado.");
    } catch (error) {
      failFeedback(error, "Erro ao guardar o prato.");
    } finally {
      setBusy(false);
    }
  };

  const addItem = async () => {
    if (!selectedCategory) return;
    setBusy(true);
    startFeedback("A adicionar prato...");
    try {
      const created = await cmsInsert<DbMenuItem[]>("menu_items", token, {
        category_id: selectedCategory,
        name_pt: "Novo prato",
        name_en: "",
        price: "",
        sort_order: categoryItems.length,
        is_active: true,
      });
      setItems((current) => [...current, ...created]);
      setMessage("");
      finishFeedback("Novo prato adicionado.");
    } catch (error) {
      failFeedback(error, "Erro ao adicionar o prato.");
    } finally {
      setBusy(false);
    }
  };

  const removeItem = async (id: string) => {
    setBusy(true);
    startFeedback("A eliminar prato...");
    try {
      await cmsDelete("menu_items", id, token);
      setItems((current) => current.filter((item) => item.id !== id));
      setMessage("");
      finishFeedback("Prato eliminado.");
    } catch (error) {
      failFeedback(error, "Erro ao eliminar o prato.");
    } finally {
      setBusy(false);
    }
  };

  const requestRemoveItem = (item: DbMenuItem) => {
    setConfirmAction({
      title: "Eliminar prato?",
      text: `Tem a certeza de que pretende eliminar “${item.name_pt || "este prato"}”? Esta ação não pode ser anulada.`,
      confirmLabel: "Eliminar prato",
      action: () => {
        setConfirmAction(null);
        void removeItem(item.id);
      },
    });
  };

  const moveItem = async (item: DbMenuItem, direction: -1 | 1) => {
    const ordered = [...categoryItems];
    const index = ordered.findIndex((entry) => entry.id === item.id);
    const target = index + direction;
    if (target < 0 || target >= ordered.length) return;
    const other = ordered[target];
    const a = { ...item, sort_order: other.sort_order };
    const b = { ...other, sort_order: item.sort_order };
    setBusy(true);
    startFeedback("A alterar ordem...");
    try {
      setItems((current) => current.map((entry) => entry.id === a.id ? a : entry.id === b.id ? b : entry));
      await Promise.all([
        cmsUpdate("menu_items", a.id, token, { sort_order: a.sort_order }),
        cmsUpdate("menu_items", b.id, token, { sort_order: b.sort_order }),
      ]);
      finishFeedback("Ordem atualizada.");
    } catch (error) {
      await loadData().catch(() => undefined);
      failFeedback(error, "Erro ao alterar a ordem.");
    } finally {
      setBusy(false);
    }
  };

  const uploadGallery = async (file: File | null) => {
    if (!file) return;
    setBusy(true);
    startFeedback("A carregar fotografia...");
    try {
      const uploaded = await uploadGalleryImage(file, token);
      const created = await cmsInsert<DbGalleryImage[]>("gallery_images", token, {
        ...uploaded,
        alt_pt: "Fotografia da galeria da Faina",
        alt_en: "Faina gallery photo",
        sort_order: gallery.length,
        is_active: true,
      });
      setGallery((current) => [...current, ...created]);
      setMessage("");
      finishFeedback("Fotografia adicionada.");
    } catch (error) {
      failFeedback(error, "Erro ao carregar a fotografia.");
    } finally {
      setBusy(false);
    }
  };

  const saveGalleryImage = async (image: DbGalleryImage) => {
    setBusy(true);
    startFeedback("A guardar fotografia...");
    try {
      await cmsUpdate("gallery_images", image.id, token, {
        alt_pt: image.alt_pt,
        alt_en: image.alt_en,
        is_active: image.is_active,
        sort_order: image.sort_order,
      });
      setMessage("");
      finishFeedback("Fotografia guardada.");
    } catch (error) {
      failFeedback(error, "Erro ao guardar a fotografia.");
    } finally {
      setBusy(false);
    }
  };

  const removeGalleryImage = async (image: DbGalleryImage) => {
    setBusy(true);
    startFeedback("A eliminar fotografia...");
    try {
      await deleteGalleryAsset(image, token);
      setGallery((current) => current.filter((entry) => entry.id !== image.id));
      setMessage("");
      finishFeedback("Fotografia eliminada.");
    } catch (error) {
      failFeedback(error, "Erro ao eliminar a fotografia.");
    } finally {
      setBusy(false);
    }
  };

  const requestRemoveGalleryImage = (image: DbGalleryImage) => {
    setConfirmAction({
      title: "Eliminar fotografia?",
      text: "Tem a certeza de que pretende eliminar esta fotografia da galeria? Esta ação não pode ser anulada.",
      confirmLabel: "Eliminar fotografia",
      action: () => {
        setConfirmAction(null);
        void removeGalleryImage(image);
      },
    });
  };

  const moveGallery = async (image: DbGalleryImage, direction: -1 | 1) => {
    const ordered = [...gallery].sort((a, b) => a.sort_order - b.sort_order);
    const index = ordered.findIndex((entry) => entry.id === image.id);
    const target = index + direction;
    if (target < 0 || target >= ordered.length) return;
    const other = ordered[target];
    const a = { ...image, sort_order: other.sort_order };
    const b = { ...other, sort_order: image.sort_order };
    setBusy(true);
    startFeedback("A alterar ordem...");
    try {
      setGallery((current) => current.map((entry) => entry.id === a.id ? a : entry.id === b.id ? b : entry));
      await Promise.all([
        cmsUpdate("gallery_images", a.id, token, { sort_order: a.sort_order }),
        cmsUpdate("gallery_images", b.id, token, { sort_order: b.sort_order }),
      ]);
      finishFeedback("Ordem atualizada.");
    } catch (error) {
      await loadData().catch(() => undefined);
      failFeedback(error, "Erro ao alterar a ordem.");
    } finally {
      setBusy(false);
    }
  };

  const feedbackUi = feedback ? <div className="cms-overlay" role="status" aria-live="polite">
    <div className="cms-feedback-card">
      <div className={`cms-feedback-icon cms-feedback-icon--${feedback.type}`}>
        {feedback.type === "loading" ? <span className="cms-spinner" /> : feedback.type === "success" ? "✓" : "!"}
      </div>
      <strong>{feedback.type === "loading" ? "A processar" : feedback.type === "success" ? "Concluído" : "Ocorreu um erro"}</strong>
      <p>{feedback.text}</p>
    </div>
  </div> : null;

  const confirmUi = confirmAction ? <div className="cms-overlay cms-overlay--confirm" role="dialog" aria-modal="true" aria-labelledby="cms-confirm-title">
    <div className="cms-confirm-card">
      <div className="cms-confirm-icon">!</div>
      <h2 id="cms-confirm-title">{confirmAction.title}</h2>
      <p>{confirmAction.text}</p>
      <div className="cms-confirm-actions">
        <button type="button" className="button button--outline" onClick={() => setConfirmAction(null)}>Cancelar</button>
        <button type="button" className="cms-confirm-delete" onClick={confirmAction.action}>{confirmAction.confirmLabel}</button>
      </div>
    </div>
  </div> : null;

  if (!session) {
    return <main className="cms-login-page">
      {feedbackUi}
      {confirmUi}
      <section className="cms-login-shell">
        <div className="cms-login-visual" aria-hidden="true">
          <Image
            src="/images/pages/home/hero/Mediterranean Seafood Feast at Faina.png"
            alt=""
            fill
            priority
            sizes="(max-width: 860px) 100vw, 48vw"
          />
          <div className="cms-login-visual__overlay" />
          <div className="cms-login-visual__content">
            <span className="cms-login-visual__line" />
            <p>Gestão Faina</p>
            <h2>Ementa e galeria, sempre atualizadas.</h2>
          </div>
          <div className="cms-login-pattern">
            <Image src="/images/brand/patterns/faina-azulejo-strip.png" alt="" fill sizes="48vw" />
          </div>
        </div>

        <div className="cms-login-panel">
          <div className="cms-login-panel__inner">
            <a className="cms-login-logo" href="/pt" aria-label="Voltar ao website da Faina">
              <Image src="/images/brand/logo/faina-logo.png" alt="Faina" width={180} height={72} priority />
            </a>

            <div className="cms-login-copy">
              <p className="cms-login-kicker">Área reservada</p>
              <h1>{authMode === "signin" ? "Bem-vinda" : "Criar acesso"}</h1>
              <p>{authMode === "signin" ? "Entre para gerir a ementa e a galeria do website." : "Crie o acesso de gestão da Faina."}</p>
            </div>

            <div className="cms-login-form">
              <label>
                <span>Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </label>
              <label>
                <span>Palavra-passe</span>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} autoComplete={authMode === "signin" ? "current-password" : "new-password"} />
              </label>

              <button className="cms-login-submit" type="button" disabled={busy || !email || password.length < 8} onClick={doAuth}>
                {busy ? "A processar..." : authMode === "signin" ? "Entrar" : "Criar acesso"}
              </button>

              <button className="cms-login-switch" type="button" onClick={() => setAuthMode(authMode === "signin" ? "signup" : "signin")}>
                {authMode === "signin" ? "Primeira vez? Criar acesso" : "Já tem acesso? Entrar"}
              </button>
            </div>

            {message && <p className="cms-message">{message}</p>}

            <a className="cms-login-back" href="/pt">← Voltar ao website</a>
          </div>
        </div>
      </section>
    </main>;
  }

  return <main className="cms-page">
    {feedbackUi}
    {confirmUi}
    <header className="cms-header">
      <div className="cms-header__brand">
        <Image src="/images/brand/logo/faina-logo.png" alt="Faina" width={150} height={60} />
        <div><p className="eyebrow">Área de gestão</p><h1>Gestão Faina</h1></div>
      </div>
      <button type="button" className="cms-link-button" onClick={logout}>Terminar sessão</button>
    </header>

    <nav className="cms-tabs" aria-label="Áreas de gestão">
      <button className={tab === "menu" ? "active" : ""} onClick={() => setTab("menu")}>Ementa</button>
      <button className={tab === "gallery" ? "active" : ""} onClick={() => setTab("gallery")}>Galeria</button>
    </nav>

    {message && <p className="cms-message cms-message--top">{message}</p>}

    {tab === "menu" ? <section className="cms-workspace">
      <aside className="cms-sidebar">
        <h2>Categorias</h2>

        <label className="cms-category-select">
          <span>Escolher categoria</span>
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name_pt}</option>)}
          </select>
        </label>

        <div className="cms-category-list">
          {categories.map((category) => <button key={category.id} className={selectedCategory === category.id ? "active" : ""} onClick={() => setSelectedCategory(category.id)}>{category.name_pt}</button>)}
        </div>
      </aside>

      <div className="cms-content">
        {categories.filter((category) => category.id === selectedCategory).map((category) => <section className="cms-card cms-category-card" key={category.id}>
          <div className="cms-card-heading"><h2>Categoria</h2><label className="cms-toggle"><input type="checkbox" checked={category.is_active} onChange={(e) => setCategories((current) => current.map((entry) => entry.id === category.id ? { ...entry, is_active: e.target.checked } : entry))} /> Ativa</label></div>
          <div className="cms-grid-2">
            <label>Nome PT<input value={category.name_pt} onChange={(e) => setCategories((current) => current.map((entry) => entry.id === category.id ? { ...entry, name_pt: e.target.value } : entry))} /></label>
            <label>Nome EN<input value={category.name_en} onChange={(e) => setCategories((current) => current.map((entry) => entry.id === category.id ? { ...entry, name_en: e.target.value } : entry))} /></label>
            <label>Introdução PT<textarea value={category.intro_pt} onChange={(e) => setCategories((current) => current.map((entry) => entry.id === category.id ? { ...entry, intro_pt: e.target.value } : entry))} /></label>
            <label>Introdução EN<textarea value={category.intro_en} onChange={(e) => setCategories((current) => current.map((entry) => entry.id === category.id ? { ...entry, intro_en: e.target.value } : entry))} /></label>
          </div>
          <button type="button" className="button button--ink" disabled={busy} onClick={() => saveCategory(category)}>Guardar categoria</button>
        </section>)}

        <div className="cms-section-title">
          <div><p className="eyebrow">Pratos</p><h2>{categoryItems.length} itens</h2></div>
          <button type="button" className="button button--gold" onClick={addItem} disabled={busy}>+ Adicionar prato</button>
        </div>

        <div className="cms-items">
          {categoryItems.map((item, index) => <article className="cms-card cms-item-card" key={item.id}>
            <div className="cms-card-heading">
              <strong>{item.name_pt || "Novo prato"}</strong>
              <div className="cms-order"><button type="button" onClick={() => moveItem(item, -1)} disabled={index === 0}>↑</button><button type="button" onClick={() => moveItem(item, 1)} disabled={index === categoryItems.length - 1}>↓</button></div>
            </div>
            <div className="cms-grid-2">
              <label>Nome PT<input value={item.name_pt} onChange={(e) => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, name_pt: e.target.value } : entry))} /></label>
              <label>Nome EN<input value={item.name_en} onChange={(e) => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, name_en: e.target.value } : entry))} /></label>
              <label>Preço<input value={item.price} onChange={(e) => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, price: e.target.value } : entry))} placeholder="18,50 €" /></label>
              <div className="cms-checks"><label><input type="checkbox" checked={item.is_active} onChange={(e) => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, is_active: e.target.checked } : entry))} /> Visível</label></div>
            </div>
            <div className="cms-actions"><button type="button" className="button button--ink" onClick={() => saveItem(item)} disabled={busy}>Guardar</button><button type="button" className="cms-danger" onClick={() => requestRemoveItem(item)} disabled={busy}>Eliminar</button></div>
          </article>)}
        </div>
      </div>
    </section> : <section className="cms-gallery">
      <div className="cms-section-title">
        <div><p className="eyebrow">Galeria</p><h2>Fotografias do website</h2></div>
        <label className="button button--gold cms-upload">+ Adicionar fotografia<input type="file" accept="image/*" onChange={(e) => { uploadGallery(e.target.files?.[0] ?? null); e.currentTarget.value = ""; }} /></label>
      </div>
      <div className="cms-gallery-grid">
        {[...gallery].sort((a, b) => a.sort_order - b.sort_order).map((image, index, ordered) => <article className="cms-card cms-gallery-card" key={image.id}>
          <div className="cms-gallery-preview"><img src={image.image_url ?? ""} alt={image.alt_pt || "Fotografia Faina"} /></div>
          <div className="cms-order"><button type="button" onClick={() => moveGallery(image, -1)} disabled={index === 0}>↑</button><button type="button" onClick={() => moveGallery(image, 1)} disabled={index === ordered.length - 1}>↓</button></div>
          <label>Descrição PT<input value={image.alt_pt} onChange={(e) => setGallery((current) => current.map((entry) => entry.id === image.id ? { ...entry, alt_pt: e.target.value } : entry))} /></label>
          <label>Descrição EN<input value={image.alt_en} onChange={(e) => setGallery((current) => current.map((entry) => entry.id === image.id ? { ...entry, alt_en: e.target.value } : entry))} /></label>
          <label className="cms-toggle"><input type="checkbox" checked={image.is_active} onChange={(e) => setGallery((current) => current.map((entry) => entry.id === image.id ? { ...entry, is_active: e.target.checked } : entry))} /> Visível no site</label>
          <div className="cms-gallery-actions">
            <button className="button button--ink" type="button" onClick={() => saveGalleryImage(image)} disabled={busy}>Guardar</button>
            <button className="cms-danger cms-danger--button" type="button" onClick={() => requestRemoveGalleryImage(image)} disabled={busy}>Eliminar fotografia</button>
          </div>
        </article>)}
      </div>
    </section>}
  </main>;
}
