import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-img", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-screen overflow-hidden">
      <img src="/images/hero/hotel-front-view-6.webp" alt="Kirant Hotel" className="hero-img h-full w-full object-cover" />
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm uppercase tracking-widest">Scroll Down</p>
    </section>
  );
}