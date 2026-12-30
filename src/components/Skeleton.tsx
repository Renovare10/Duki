import { useEffect, useState } from "react";

/**
 * Placeholder blocks for content that is still loading. Nothing shows for the first 90 ms, so a
 * fast load never flashes a skeleton; after that the layout is already in place (no jump).
 */
function useDelayed(ms: number): boolean {
  const [show, setShow] = useState(ms <= 0);
  useEffect(() => {
    if (ms <= 0) return;
    const id = window.setTimeout(() => setShow(true), ms);
    return () => window.clearTimeout(id);
  }, [ms]);
  return show;
}

export function HomeSkeleton({ delayMs = 90 }: { delayMs?: number }) {
  const show = useDelayed(delayMs);
  return (
    <div className={`skeleton home-skeleton${show ? " on" : ""}`} aria-busy="true" aria-label="Loading the shelves">
      {[0, 1].map((row) => (
        <section className="shelf" key={row}>
          <div className="sk-line sk-title" />
          <div className="shelf-track">
            {[0, 1, 2, 3].map((i) => (
              <div className="sk-card" key={i}>
                <div className="sk-cover" />
                <div className="sk-line" />
                <div className="sk-line short" />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function ReaderSkeleton({ delayMs = 90 }: { delayMs?: number }) {
  const show = useDelayed(delayMs);
  return (
    <div className={`skeleton reader-skeleton${show ? " on" : ""}`} aria-busy="true" aria-label="Opening the story">
      <div className="sk-line sk-h1" />
      {[0, 1, 2].map((p) => (
        <div className="sk-para" key={p}>
          <div className="sk-line" />
          <div className="sk-line" />
          <div className="sk-line" />
          <div className="sk-line short" />
        </div>
      ))}
    </div>
  );
}
