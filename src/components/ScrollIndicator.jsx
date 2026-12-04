import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const IDLE_TIME = 2000;

export default function ScrollIndicator() {
  const root = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timer;

    const onScroll = () => {
      setVisible(false);
      clearTimeout(timer);
      timer = setTimeout(() => {
        const footer = document.querySelector("footer");
        const atFooter = footer && footer.getBoundingClientRect().top < window.innerHeight;
        setVisible(!atFooter);
      }, IDLE_TIME);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(
          ".hex-light",
          { strokeDashoffset: 18 },
          { strokeDashoffset: -100, duration: 1.45, ease: "none" },
          0
        )
        .fromTo(
          ".stem-light",
          { strokeDashoffset: 25 },
          { strokeDashoffset: -100, duration: 1.14, ease: "none" },
          1.22
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div
      ref={root}
      className={`fixed bottom-7 left-1/2 z-30 -translate-x-1/2 drop-shadow-[0_0_4px_rgba(0,0,0,0.9)] transition-all duration-500 ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <button
        onClick={scrollDown}
        aria-label="Scroll down"
        className="flex cursor-pointer flex-col items-center text-white"
      >
        <svg className="h-[72px] w-8 overflow-visible" viewBox="0 0 32 72" fill="none">
          <defs>
            <filter id="goldGlow" filterUnits="userSpaceOnUse" x="-10" y="-10" width="52" height="92">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M16 1.5L29.5 9.2V26.8L16 34.5L2.5 26.8V9.2L16 1.5ZM16 34.5V71"
            stroke="white"
            strokeOpacity="0.55"
          />

          {["M16 1.5L2.5 9.2V26.8L16 34.5", "M16 1.5L29.5 9.2V26.8L16 34.5"].map((d) => (
            <path
              key={d}
              d={d}
              className="hex-light"
              pathLength="100"
              stroke="#E8B96B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="18 200"
              strokeDashoffset="18"
              filter="url(#goldGlow)"
            />
          ))}

          <path
            d="M16 34.5V71"
            className="stem-light"
            pathLength="100"
            stroke="#E8B96B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="25 200"
            strokeDashoffset="25"
            filter="url(#goldGlow)"
          />
        </svg>

        <span className="mt-2 text-[11px] font-medium uppercase tracking-[0.2em]">Scroll Down</span>
      </button>
    </div>
  );
}