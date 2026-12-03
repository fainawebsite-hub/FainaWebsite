export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export type CmsSession = {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  user?: { email?: string };
};

export type DbMenuCategory = {
  id: string;
  slug: string;
  name_pt: string;
  name_en: string;
  intro_pt: string;
  intro_en: string;
  availability_pt: string | null;
  availability_en: string | null;
  sort_order: number;
  is_active: boolean;
};

export type DbMenuItem = {
  id: string;
  category_id: string;
  name_pt: string;
  name_en: string;
  price: string;
  sort_order: number;
  is_active: boolean;
};

export type DbGalleryImage = {
  id: string;
  storage_path: string | null;
  image_url: string | null;
  alt_pt: string;
  alt_en: string;
  sort_order: number;
  is_active: boolean;
};

export type DbSpecialMenu = {
  id: string;
  title_pt: string;
  title_en: string;
  storage_path: string;
  file_url: string;
  file_type: "application/pdf" | "image/jpeg" | "image/png";
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type DbSpecialMenuSettings = {
  id: number;
  subtitle_pt: string;
  subtitle_en: string;
  updated_at: string;
};

function ensureConfig() {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Supabase não está configurado.");
}

function publicHeaders(): Record<string, string> {
  ensureConfig();
  return { apikey: SUPABASE_KEY, "Content-Type": "application/json" };
}

function authHeaders(token: string): Record<string, string> {
  return { ...publicHeaders(), Authorization: `Bearer ${token}` };
}

async function parseResponse<T>(response: Response): Promise<T> {
  const body = await response.text();
  const data = body ? JSON.parse(body) : null;
  if (!response.ok) {
    const message = data?.message || data?.msg || data?.error_description || data?.error || "Pedido falhou.";
    throw new Error(message);
  }
  return data as T;
}

export async function signIn(email: string, password: string) {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: publicHeaders(),
    body: JSON.stringify({ email, password }),
  });
  return parseResponse<CmsSession>(response);
}

export async function getPublicMenu() {
  ensureConfig();
  const [categoriesResponse, itemsResponse] = await Promise.all([
    fetch(`${SUPABASE_URL}/rest/v1/menu_categories?select=*&is_active=eq.true&order=sort_order.asc`, { headers: publicHeaders(), cache: "no-store" }),
    fetch(`${SUPABASE_URL}/rest/v1/menu_items?select=*&is_active=eq.true&order=sort_order.asc`, { headers: publicHeaders(), cache: "no-store" }),
  ]);
  return {
    categories: await parseResponse<DbMenuCategory[]>(categoriesResponse),
    items: await parseResponse<DbMenuItem[]>(itemsResponse),
  };
}

export async function getPublicGallery() {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/gallery_images?select=*&is_active=eq.true&order=sort_order.asc`, {
    headers: publicHeaders(),
    cache: "no-store",
  });
  return parseResponse<DbGalleryImage[]>(response);
}

export async function getPublicSpecialMenus() {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/special_menus?select=*&is_active=eq.true&order=sort_order.asc`, {
    headers: publicHeaders(),
    cache: "no-store",
  });
  return parseResponse<DbSpecialMenu[]>(response);
}

export async function getPublicSpecialMenuSettings() {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/special_menu_settings?select=*&id=eq.1&limit=1`, {
    headers: publicHeaders(),
    cache: "no-store",
  });
  const rows = await parseResponse<DbSpecialMenuSettings[]>(response);
  return rows[0] ?? null;
}

export async function cmsSelect<T>(table: string, token: string, query = "select=*") {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: authHeaders(token),
    cache: "no-store",
  });
  return parseResponse<T>(response);
}

export async function cmsInsert<T>(table: string, token: string, payload: unknown) {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: { ...authHeaders(token), Prefer: "return=representation" },
    body: JSON.stringify(payload),
  });
  return parseResponse<T>(response);
}

export async function cmsUpdate<T>(table: string, id: string, token: string, payload: unknown) {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { ...authHeaders(token), Prefer: "return=representation" },
    body: JSON.stringify(payload),
  });
  return parseResponse<T>(response);
}

export async function cmsDelete(table: string, id: string, token: string) {
  ensureConfig();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  if (!response.ok) await parseResponse(response);
}

export async function uploadGalleryImage(file: File, token: string) {
  ensureConfig();
  const safe = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
  const path = `${Date.now()}-${safe}`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/gallery/${path}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "false",
    },
    body: file,
  });
  await parseResponse(response);
  return {
    storage_path: path,
    image_url: `${SUPABASE_URL}/storage/v1/object/public/gallery/${path}`,
  };
}

export async function uploadSpecialMenuFile(file: File, token: string) {
  ensureConfig();

  const allowed = ["application/pdf", "image/jpeg", "image/png"];
  if (!allowed.includes(file.type)) {
    throw new Error("Formato não permitido. Use PDF, JPG ou PNG.");
  }

  const safe = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safe}`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/special-menus/${path}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": file.type,
      "x-upsert": "false",
    },
    body: file,
  });
  await parseResponse(response);

  return {
    storage_path: path,
    file_url: `${SUPABASE_URL}/storage/v1/object/public/special-menus/${path}`,
    file_type: file.type as DbSpecialMenu["file_type"],
  };
}


export async function deleteGalleryAsset(image: DbGalleryImage, token: string) {
  await cmsDelete("gallery_images", image.id, token);

  if (!image.storage_path) return;

  try {
    const response = await fetch(`${SUPABASE_URL}/storage/v1/object/gallery`, {
      method: "DELETE",
      headers: authHeaders(token),
      body: JSON.stringify({ prefixes: [image.storage_path] }),
    });
    if (!response.ok) await parseResponse(response);
  } catch {
    // The gallery record is already removed from the website.
    // A storage cleanup failure must not restore a deleted gallery image.
  }
}


export async function deleteSpecialMenuAsset(menu: DbSpecialMenu, token: string) {
  await cmsDelete("special_menus", menu.id, token);

  try {
    const response = await fetch(`${SUPABASE_URL}/storage/v1/object/special-menus`, {
      method: "DELETE",
      headers: authHeaders(token),
      body: JSON.stringify({ prefixes: [menu.storage_path] }),
    });
    if (!response.ok) await parseResponse(response);
  } catch {
    // The CMS record is already removed. Storage cleanup can be retried manually if needed.
  }
}
