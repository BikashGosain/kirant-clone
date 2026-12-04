import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Intro() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal", {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="flex flex-col items-center gap-12 bg-cream px-6 py-24 text-forest">
      <img src="/images/about/reception-1.webp" alt="Kirant reception" className="reveal w-full max-w-4xl" />
      <p className="reveal max-w-3xl text-center font-display text-2xl md:text-4xl">
        Nestled in the heart of the mountains, Kirant Hotel is a modern retreat where adventure
        and luxury exist in perfect harmony. Inspired by the spirit of exploration, the hotel
        offers a seamless blend of sleek design, breathtaking alpine landscapes, and world-class
        comfort.
      </p>
    </section>
  );
}