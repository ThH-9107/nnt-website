"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function CreativePhotoSlideshow({ id, slides }: { id: string; slides: ReactNode[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const last = slides.length - 1;

  function goTo(index: number) {
    const element = track.current;
    if (element && index >= 0 && index <= last) {
      element.scrollLeft = index * element.clientWidth;
      setCurrent(index);
    }
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  return <div className="creative-photo-slideshow" onKeyDown={handleKeys}>
    <div
      id={id}
      className="creative-photo-slides"
      ref={track}
      role="group"
      aria-label="Photo slideshow"
      tabIndex={0}
      onScroll={event => {
        const { scrollLeft, clientWidth } = event.currentTarget;
        if (clientWidth) setCurrent(Math.min(last, Math.max(0, Math.round(scrollLeft / clientWidth))));
      }}
    >
      {slides.map((slide, index) => <div key={index} className="creative-photo-slide" inert={index !== current}>{slide}</div>)}
    </div>
    {last > 0 && <div className="creative-photo-controls">
      <button type="button" aria-label="Previous photo" aria-controls={id} aria-disabled={current === 0} onClick={() => goTo(current - 1)}>←</button>
      <span aria-live="polite" aria-atomic="true">{current + 1} / {slides.length}</span>
      <button type="button" aria-label="Next photo" aria-controls={id} aria-disabled={current === last} onClick={() => goTo(current + 1)}>→</button>
    </div>}
  </div>;
}
