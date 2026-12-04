import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Intro() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal", {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="flex min-h-[60vh] items-center justify-center bg-black px-6 py-20">
      <p className="reveal max-w-[62vw] text-center font-sans text-[2.2vw] leading-normal text-gray-400 max-md:max-w-full max-md:text-xl [&>span]:text-white">
        Nestled in the heart of the mountains, <span>Kirant Hotel</span> is a{" "}
        <span>modern retreat</span> where adventure and luxury exist in perfect harmony. Inspired
        by <span>the spirit of exploration</span>, the hotel offers a seamless blend of sleek
        design, breathtaking <span>alpine landscapes</span>, and{" "}
        <span>world-class comfort.</span>
      </p>
    </section>
  );
}