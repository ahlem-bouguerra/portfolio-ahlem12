import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { projectMediaNote } from "../lib/data";

// Vignette d'un média : l'image elle-même, ou pour une vidéo son poster
// (à défaut, la première image de la vidéo).
export function MediaThumb({ item, className = "" }) {
  if (item.type === "video" && !item.poster) {
    return (
      <video
        src={`${item.src}#t=0.1`}
        muted
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.type === "video" ? item.poster : item.src}
      alt={item.caption || ""}
      loading="lazy"
      className={className}
    />
  );
}

export default function ProjectGallery({ project, onClose }) {
  const media = project.media;
  const count = media.length;
  const [index, setIndex] = useState(0);
  const closeRef = useRef(null);
  const current = media[index];

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Clavier (Échap, flèches), scroll de la page bloqué, focus rendu à la fermeture.
  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      // Laisser les flèches au lecteur vidéo quand il a le focus.
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose, prev, next]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Aperçu du projet ${project.name}`}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-950/85 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 mb-3 text-white">
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-bold truncate">{project.name}</h3>
            {current.caption && <p className="text-sm text-slate-300">{current.caption}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="shrink-0 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative flex items-center justify-center rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
          {current.type === "video" ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              muted
              playsInline
              className="w-full max-h-[70vh] bg-black"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={current.src}
              src={current.src}
              alt={current.caption || project.name}
              className="w-full max-h-[70vh] object-contain"
            />
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Média précédent"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-slate-800 shadow-lg hover:bg-white transition-colors"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Média suivant"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-slate-800 shadow-lg hover:bg-white transition-colors"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <div className="mt-4 flex gap-2 justify-center overflow-x-auto pb-1">
            {media.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={item.caption || `Média ${i + 1}`}
                className={`relative shrink-0 w-24 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  i === index ? "border-white opacity-100" : "border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <MediaThumb item={item} className="w-full h-full object-cover object-top" />
                {item.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                    <Play size={16} className="fill-white" />
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        <p className="mt-3 text-xs text-slate-400 text-center">
          {projectMediaNote}
          {count > 1 && ` · ${index + 1} / ${count}`}
        </p>
      </div>
    </div>,
    document.body
  );
}
