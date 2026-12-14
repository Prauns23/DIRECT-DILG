import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { authSlides } from "../../data/auth-slides";

const INTERVAL_MS = 3000;

export default function AuthShowcase({ startAt = 0 }) {
  const [index, setIndex] = useState(startAt);
  const [paused, setPaused] = useState(false);
  const count = authSlides.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );

  // Move to the next slide every 3 seconds.
  // The timer restarts whenever the slide changes, so a click resets it.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (paused || reduceMotion) return;

    const timer = setTimeout(next, INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, paused, next]);

  return (
    <aside
      aria-roledescription="carousel"
      aria-label="DIRECT highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative h-full overflow-hidden rounded-[44px] bg-panel"
    >
      <div className="flex h-full flex-col items-center justify-center gap-12 px-12 py-16">
        {/* Illustrations: stacked, only the active one is visible */}
        <div className="relative aspect-[412/428] w-full max-w-[412px]">
          {authSlides.map((slide, i) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              aria-hidden={i !== index}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        {/* Sliding dots */}
        <div className="flex items-center gap-1" aria-hidden="true">
          {authSlides.map((slide, i) => (
            <span
              key={slide.id}
              className={`h-3 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                i === index ? "w-[38px] bg-navy-card" : "w-3 bg-navy-section/40"
              }`}
            />
          ))}
        </div>

        {/* Captions: stacked and cross-faded like the illustrations */}
        <div className="relative h-16 w-full max-w-[408px]">
          {authSlides.map((slide, i) => (
            <p
              key={slide.id}
              className={`absolute inset-x-0 top-0 text-center text-2xl text-navy-section transition-opacity duration-700 motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              {slide.caption.map((part, j) =>
                part.bold ? (
                  <strong key={j} className="font-bold tracking-[-0.04em]">
                    {part.text}
                  </strong>
                ) : (
                  <span key={j} className="font-normal">
                    {part.text}
                  </span>
                ),
              )}
            </p>
          ))}
        </div>
      </div>

      {/* Click zones: left half = previous, right half = next */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={prev}
        className="group/prev absolute inset-y-0 left-0 z-10 flex w-1/2 cursor-pointer items-center justify-start pl-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-navy-card"
      >
        <ChevronLeft
          size={32}
          className="text-navy-section opacity-0 transition-opacity group-hover/prev:opacity-60"
        />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={next}
        className="group/next absolute inset-y-0 right-0 z-10 flex w-1/2 cursor-pointer items-center justify-end pr-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-navy-card"
      >
        <ChevronRight
          size={32}
          className="text-navy-section opacity-0 transition-opacity group-hover/next:opacity-60"
        />
      </button>
    </aside>
  );
}
