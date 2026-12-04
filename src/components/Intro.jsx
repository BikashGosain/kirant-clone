import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Intro() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".intro-text", {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".intro-text", start: "top 80%" },
      });

      gsap.fromTo(
        ".intro-img",
        { yPercent: -16 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".intro-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="bg-black">
      <div className="flex min-h-[83vh] items-center justify-center px-6 py-24">
        <p className="intro-text max-w-[20rem] text-center text-xl leading-normal text-gray-400 sm:max-w-xl md:max-w-[63vw] md:text-[2.2vw]">
          Nestled in the heart of the mountains, <span className="text-white">Kirant Hotel</span> is a{" "}
          <span className="text-white">modern retreat</span> where adventure and luxury exist in
          perfect harmony. Inspired by <span className="text-white">the spirit of exploration</span>,
          the hotel offers a seamless blend of sleek design, breathtaking{" "}
          <span className="text-white">alpine landscapes</span>, and{" "}
          <span className="text-white">world-class comfort.</span>
        </p>
      </div>

      <div className="intro-frame relative h-screen overflow-hidden">
        <img
          src="/images/about/reception-1.webp"
          alt="Kirant reception"
          className="intro-img absolute left-0 top-0 h-[120%] w-full object-cover"
        />
      </div>
    </section>
  );
}