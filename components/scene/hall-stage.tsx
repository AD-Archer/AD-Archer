'use client';

import { useEffect, useRef } from 'react';

/** Draws the lit hall behind its parent's content. The parent works without it. */
export default function HallStage() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    const root = element?.parentElement;
    if (!element || !root) return;

    let cancelled = false;
    let unmount: (() => void) | undefined;
    Promise.all([import('@/lib/scene/hall'), document.fonts.ready])
      .then(([{ mountHall }]) => {
        if (!cancelled) unmount = mountHall(root, element);
      })
      .catch(error => console.warn('The hall could not be drawn:', error));

    return () => {
      cancelled = true;
      unmount?.();
    };
  }, []);

  return <div ref={host} className="scene-host" aria-hidden />;
}
