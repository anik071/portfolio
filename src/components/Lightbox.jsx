import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const Ctx = createContext(() => {});
export const useLightbox = () => useContext(Ctx);

/** Certificate viewer built on the native <dialog>: focus trap, Esc and focus return come for free. */
export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const ref = useRef(null);

  const open = useCallback((next) => setItem(next), []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onClose={() => setItem(null)}
        onClick={(e) => {
          if (e.target === ref.current) setItem(null);
        }}
      >
        {item && (
          <figure className="lightbox-figure">
            <div className="lightbox-bar">
              <p id="lightbox-title" className="lightbox-title">
                {item.title}
              </p>
              <button type="button" className="lightbox-close" onClick={() => setItem(null)} autoFocus>
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>
            <img src={item.src} alt={item.alt} />
          </figure>
        )}
      </dialog>
    </Ctx.Provider>
  );
}
