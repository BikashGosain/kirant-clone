import { useEffect, useRef, useState } from "react";

const REELS = [0, 2, 3, 4, 5, 6];
const TOTAL = REELS.length;

export default function Reels() {
  const section = useRef(null);
  const videos = useRef([]);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState({});
  const [inView, setInView] = useState(false);

  const goTo = (index, dir) => {
    setDirection(dir);
    setProgress(0);
    setActive((index + TOTAL) % TOTAL);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (i !== active) {
        video.pause();
        video.currentTime = 0;
      } else if (inView) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active, inView]);

  return (
    <section ref={section} className="overflow-hidden bg-black py-16 text-white">
      <h2 className="mx-auto mb-12 max-w-3xl px-6 text-center font-display text-3xl md:text-5xl">
        Each moment is different and that makes them unique.
      </h2>

      <div className="relative mx-auto aspect-[480/825] w-[min(70vw,45svh)]">
        {REELS.map((n, i) => {
          const offset = ((i - active + TOTAL + 3) % TOTAL) - 3;
          const isActive = offset === 0;
          const wrapped = (direction > 0 && offset === 2) || (direction < 0 && offset === -3);

          return (
            <div
              key={n}
              onClick={() => !isActive && goTo(i, Math.sign(offset))}
              className={`absolute inset-0 ${wrapped ? "" : "transition-transform duration-700 ease-out"} ${
                isActive ? "" : "cursor-pointer"
              }`}
              style={{ transform: `translateX(${offset * 115}%) scale(${isActive ? 1 : 0.88})` }}
            >
              <video
                ref={(el) => (videos.current[i] = el)}
                src={`/videos/reel-${n}.mp4`}
                className="h-full w-full object-cover"
                muted={!isActive || muted}
                playsInline
                preload="metadata"
                onTimeUpdate={(e) => {
                  if (isActive) setProgress(e.target.currentTime / e.target.duration || 0);
                }}
                onEnded={() => goTo(active + 1, 1)}
              />

              <div
                className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-700 ${
                  isActive ? "opacity-0" : "opacity-60"
                }`}
              />

              {isActive && (
                <>
                  <div className="absolute bottom-10 right-4 flex flex-col gap-4">
                    <button
                      onClick={() => setLiked((l) => ({ ...l, [n]: !l[n] }))}
                      aria-label="Like"
                      aria-pressed={!!liked[n]}
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/45"
                    >
                      <svg viewBox="0 0 24 24" className={`size-5 ${liked[n] ? "fill-red-500 stroke-red-500" : "fill-none stroke-white"}`} strokeWidth="2">
                        <path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.100-8 11-8 11z" />
                      </svg>
                    </button>

                    <button
                      onClick={() => setMuted((m) => !m)}
                      aria-label={muted ? "Unmute reel" : "Mute reel"}
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/45"
                    >
                      <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-white" strokeWidth="2">
                        <path d="M11 5L6 9H3v6h3l5 4z" />
                        <path d={muted ? "M16 9l5 6M21 9l-5 6" : "M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12"} />
                      </svg>
                    </button>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex gap-1.5">
                    {REELS.map((item, bar) => (
                      <span key={item} className="h-0.5 flex-1 bg-white/30">
                        <span
                          className="block h-full bg-white"
                          style={{ width: `${bar < active ? 100 : bar === active ? progress * 100 : 0}%` }}
                        />
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="relative z-40 mt-10 flex justify-center gap-8">
        {[
          { step: -1, label: "Previous reel", icon: "M15 6l-6 6 6 6" },
          { step: 1, label: "Next reel", icon: "M9 6l6 6-6 6" },
        ].map((arrow) => (
          <button
            key={arrow.label}
            onClick={() => goTo(active + arrow.step, arrow.step)}
            aria-label={arrow.label}
            className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d={arrow.icon} />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}