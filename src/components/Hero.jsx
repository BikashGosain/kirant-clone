import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-img",
        { scale: 1.12 },
        { scale: 1, duration: 2.2, ease: "power3.out" }
      );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=100%",
            pin: true,
            scrub: 1,
          },
        })
        .to(".hotel-layer", { scale: 1.2, ease: "none" }, 0)
        .fromTo(
          ".reception-layer",
          { autoAlpha: 0, scale: 1.2 },
          { autoAlpha: 1, scale: 1, ease: "none" },
          0
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-screen min-h-[600px] overflow-hidden bg-black">
      <div className="hotel-layer absolute inset-0">
        <img
          src="/images/hero/hotel-front-view-6.webp"
          alt="Kirant Hotel"
          className="hero-img h-full w-full object-cover object-center"
        />
      </div>

      <div className="reception-layer invisible absolute inset-0">
        <img
          src="/images/about/reception-1.webp"
          alt="Kirant reception"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-black/20" />
    </section>
  );
}