"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getPublicGallery } from "@/lib/supabase-api";

type GalleryCarouselProps = { images: readonly string[]; alt: string };

export function GalleryCarousel({ images, alt }: GalleryCarouselProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const firstSlide = useRef<HTMLElement>(null);
  const duplicateStart = useRef<HTMLElement>(null);
  const manualPauseTimer = useRef<number | undefined>(undefined);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [sources, setSources] = useState<string[]>([...images]);

  useEffect(() => {
    let cancelled = false;
    getPublicGallery()
      .then((records) => {
        if (cancelled || records.length === 0) return;
        const next = records
          .map((record) => record.image_url)
          .filter((src): src is string => Boolean(src));
        if (next.length > 0) setSources(next);
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  const galleryImages = sources.length > 1 ? [...sources, ...sources] : sources;

  const pauseForManualNavigation = () => {
    window.clearTimeout(manualPauseTimer.current);
    setPaused(true);
    manualPauseTimer.current = window.setTimeout(() => setPaused(false), 700);
  };

  const move = (direction: -1 | 1) => {
    const element = viewport.current;
    if (!element) return;
    const loopDistance = (duplicateStart.current?.offsetLeft ?? 0) - (firstSlide.current?.offsetLeft ?? 0);
    const slideWidth = firstSlide.current?.getBoundingClientRect().width ?? element.clientWidth * 0.78;
    const track = firstSlide.current?.parentElement;
    const gap = track ? Number.parseFloat(window.getComputedStyle(track).gap) || 0 : 0;
    const step = slideWidth + gap;

    if (direction === -1 && element.scrollLeft - step < 0 && loopDistance > 0) element.scrollLeft += loopDistance;

    element.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
  };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced || sources.length < 2) return;
    const timer = window.setInterval(() => {
      const element = viewport.current;
      const loopDistance = (duplicateStart.current?.offsetLeft ?? 0) - (firstSlide.current?.offsetLeft ?? 0);
      if (element && loopDistance > 0) {
        element.scrollLeft += 0.32;
        if (element.scrollLeft >= loopDistance) element.scrollLeft -= loopDistance;
      }
    }, 16);
    return () => window.clearInterval(timer);
  }, [sources.length, paused, reduced]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    let settleTimer: number | undefined;
    const normaliseLoop = () => {
      const loopDistance = (duplicateStart.current?.offsetLeft ?? 0) - (firstSlide.current?.offsetLeft ?? 0);
      if (loopDistance > 0 && element.scrollLeft >= loopDistance) element.scrollLeft -= loopDistance;
    };
    const handleScroll = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(normaliseLoop, 120);
    };
    element.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      element.removeEventListener("scroll", handleScroll);
    };
  }, [sources.length]);

  useEffect(() => () => window.clearTimeout(manualPauseTimer.current), []);

  return <div className="gallery-carousel" aria-label={alt}>
    <div ref={viewport} className="gallery-carousel__viewport" tabIndex={0} aria-label={alt} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} onPointerCancel={() => setPaused(false)}>
      <div className="gallery-carousel__track">
        {galleryImages.map((src, index) => {
          const duplicate = index >= sources.length;
          return <figure className="gallery-carousel__slide" key={`${src}-${index}`} aria-hidden={duplicate} ref={index === 0 ? firstSlide : index === sources.length ? duplicateStart : undefined}><img src={src} alt={duplicate ? "" : `${alt} ${index + 1}`} loading={index < 3 ? "eager" : "lazy"} /></figure>;
        })}
      </div>
    </div>
    <div className="gallery-carousel__controls" aria-label="Navegação da galeria"><button type="button" onClick={() => { pauseForManualNavigation(); move(-1); }} aria-label="Ver fotografias anteriores"><ArrowLeft /></button><button type="button" onClick={() => { pauseForManualNavigation(); move(1); }} aria-label="Ver mais fotografias"><ArrowRight /></button></div>
  </div>;
}
