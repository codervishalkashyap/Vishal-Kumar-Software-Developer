import { useEffect, useRef } from "react";

// Animated gradient background + mouse-following spotlight.
// The spotlight updates CSS variables directly (no React re-renders) to stay fast.
export default function Background() {
  const spotRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia?.("(hover: hover)").matches;
    if (!canHover) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (spotRef.current) {
          spotRef.current.style.setProperty("--mx", `${e.clientX}px`);
          spotRef.current.style.setProperty("--my", `${e.clientY}px`);
        }
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-blob bg-blob--purple" />
      <div className="bg-blob bg-blob--blue" />
      <div className="bg-blob bg-blob--violet" />
      <div className="bg-grid" />
      <div className="spotlight" ref={spotRef} />
    </div>
  );
}
