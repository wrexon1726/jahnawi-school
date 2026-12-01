"use client";

import { RiArrowLeftSLine, RiArrowRightSLine, RiCloseLine, RiZoomInLine } from "@remixicon/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import { gallery, galleryCategories } from "@/data/gallery";
import { cn } from "@/utils/cn";

/** Filterable masonry grid; a click opens the photo full-screen (← → to browse, Esc to close) */
export default function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(-1);
  const closeRef = useRef(null);
  const lastTrigger = useRef(null);

  const items = category === "All" ? gallery : gallery.filter((item) => item.category === category);
  const isOpen = openIndex >= 0;
  const open = isOpen ? items[openIndex] : null;

  const show = (index, trigger) => {
    lastTrigger.current = trigger;
    setOpenIndex(index);
  };
  const close = () => {
    setOpenIndex(-1);
    lastTrigger.current?.focus();
  };
  const step = (delta) => setOpenIndex((index) => (index + delta + items.length) % items.length);

  // While the lightbox is open: hold the page, listen for keys
  useEffect(() => {
    if (!isOpen) return;
    window.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenIndex(-1);
        lastTrigger.current?.focus();
      }
      if (event.key === "ArrowRight") setOpenIndex((index) => (index + 1) % items.length);
      if (event.key === "ArrowLeft") setOpenIndex((index) => (index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, items.length]);

  return (
    <section className="section">
      <div className="container">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2">
          {galleryCategories.map((name) => {
            const count = name === "All" ? gallery.length : gallery.filter((item) => item.category === name).length;
            const active = category === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(name)}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-cta transition-colors duration-300",
                  active ? "border-brand bg-brand text-paper" : "border-line bg-paper text-ink hover:border-brand",
                )}
              >
                {name}
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[0.75rem]",
                    active ? "bg-paper/15 text-paper" : "bg-surface text-muted",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <ul key={category} className="mt-stack columns-1 gap-grid sm:columns-2 lg:columns-3">
          {items.map((item, index) => (
            <li key={item.src} className="mb-grid break-inside-avoid">
              <button
                type="button"
                onClick={(event) => show(index, event.currentTarget)}
                className="group relative block w-full overflow-hidden rounded-media text-left"
              >
                <Photo
                  photo={item}
                  sizes="(min-width: 64rem) 26rem, (min-width: 40rem) 50vw, 100vw"
                  style={{ aspectRatio: `${item.width} / ${item.height}` }}
                  imageClassName="transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-full bg-paper/20 px-3 py-1 text-eyebrow backdrop-blur">{item.category}</span>
                  <span className="center size-9 rounded-full bg-paper text-brand">
                    <RiZoomInLine size={18} aria-hidden />
                  </span>
                </span>
                <span className="sr-only">Open photo: {item.alt}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          data-lenis-prevent
          className="fixed inset-0 z-100 flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={(event) => event.target === event.currentTarget && close()}
        >
          <div className="flex items-center justify-between gap-4 p-4 text-paper md:px-8">
            <p className="text-caption text-paper/70">
              {openIndex + 1} / {items.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="center size-11 rounded-full bg-paper/10 transition-colors hover:bg-paper/20"
            >
              <RiCloseLine size={24} aria-hidden />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24"
            onClick={(event) => event.target === event.currentTarget && close()}
          >
            <figure className="flex max-h-full flex-col items-center gap-4">
              <Image
                key={open.src}
                src={open.src}
                alt={open.alt}
                width={open.width}
                height={open.height}
                sizes="90vw"
                className="max-h-[72svh] w-auto rounded-card object-contain"
                priority
              />
              <figcaption className="max-w-2xl text-center text-body text-paper/80">{open.alt}</figcaption>
            </figure>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-2 center size-12 -translate-y-1/2 rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20 md:left-8"
                >
                  <RiArrowLeftSLine size={28} aria-hidden />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-2 center size-12 -translate-y-1/2 rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20 md:right-8"
                >
                  <RiArrowRightSLine size={28} aria-hidden />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            )}
          </div>
          <div className="h-8" />
        </div>
      )}
    </section>
  );
}
