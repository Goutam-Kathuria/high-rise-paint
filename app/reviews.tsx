"use client";

import { useState, useEffect, useRef, useId } from "react";
import { reviews } from "./business";
import { I } from "./icons";

export function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const [position, setPosition] = useState({ previous: false, next: false });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const measure = () => {
      const left = element.scrollLeft;
      const next = left + element.clientWidth < element.scrollWidth - 2;
      const previous = left > 2;
      setPosition((old) => old.previous === previous && old.next === next ? old : { previous, next });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      resize.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, []);
  const move = (direction: number) => {
    const element = track.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  if (!reviews.length) return null;
  return (
    <section className="wrap block customer" id="reviews" aria-labelledby="review-title">
      <div className="heading" data-in>
        <div>
          <div className="eye">Customer reviews</div>
          <h2 id="review-title">What clients say</h2>
        </div>
        {reviews.length > 1 && (
          <div className="review-controls">
            <button type="button" aria-label="Previous review" aria-controls={id}
              disabled={!position.previous} onClick={() => move(-1)}>
              <I n="left" z={23} />
            </button>
            <button type="button" aria-label="Next review" aria-controls={id}
              disabled={!position.next} onClick={() => move(1)}>
              <I n="right" z={23} />
            </button>
          </div>
        )}
      </div>
      <div className={"voices" + (reviews.length < 4 ? " short-track" : "")}
        ref={track} id={id} tabIndex={0} role="group" aria-label="Customer review carousel"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        {reviews.map((r, i) => (
          <figure key={r.person + "-" + i}>
            <div className="quotation" aria-hidden="true">“</div>
            <blockquote>{r.quote}</blockquote>
            <figcaption>
              <i aria-hidden="true" className={"paint-chip tone-" + (i % 3)} />
              <div><strong>{r.person}</strong><span>{r.project}</span></div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
