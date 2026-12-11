import { createContext, useContext, useEffect, useState } from "react";

// Global pause for every looping animation (shader, pulses). Required for anything moving > 5 s.
const Ctx = createContext({ paused: false, toggle: () => {} });
export const useMotion = () => useContext(Ctx);

export function MotionProvider({ children }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-paused", paused);
  }, [paused]);
  return <Ctx.Provider value={{ paused, toggle: () => setPaused((p) => !p) }}>{children}</Ctx.Provider>;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
