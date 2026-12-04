import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Experiences() {
  const dining = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: dining.current,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: 1,
          },
        })
        .to(".word-left", { y: "-50vh", autoAlpha: 0, duration: 1 }, 0.2)
        .to(".word-right", { y: "50vh", autoAlpha: 0, duration: 1 }, 0.2)
        .fromTo(
          ".dining-image",
          { clipPath: "inset(50% 50% 50% 50%)", scale: 1.2 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.4, ease: "none" },
          0.3
        )
        .to({}, { duration: 0.3 });
    }, dining);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="h-screen min-h-[600px] overflow-hidden">
        <img
          src="/images/wellness/meditation-1.webp"
          alt="Wellness & Spa"
          className="h-full w-full object-cover"
        />
      </section>

      <section ref={dining} className="relative h-screen min-h-[600px] overflow-hidden bg-[#f9f8f4]">
        <h2 className="absolute inset-0 flex flex-col items-center justify-center gap-2 font-display text-6xl uppercase text-forest md:text-8xl">
          <span className="word-left">Exquisite</span>
          <span className="word-right">Dining</span>
        </h2>

        <img
          src="/images/dining/dining-1.webp"
          alt="Exquisite Dining"
          className="dining-image relative h-full w-full object-cover"
        />
      </section>
    </>
  );
}