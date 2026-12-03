import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function Digit({ value }) {
    return (
        <span className="inline-block h-[1em] overflow-hidden">
            <span
                className="flex flex-col transition-transform duration-300 ease-out"
                style={{ transform: `translateY(-${value * 10}%)` }}
            >
                {DIGITS.map((d) => (
                    <span key={d} className="block h-[1em] leading-[1em]">
                        {d}
                    </span>
                ))}
            </span>
        </span>
    );
}

export default function Preloader({ onEnter, onComplete }) {
    const root = useRef(null);
    const exiting = useRef(false);
    const [count, setCount] = useState(0);

    useEffect(() => {
        const counter = { value: 0 };

        const ctx = gsap.context(() => {
            gsap.set(".keyhole", { autoAlpha: 0, scale: 0.9 });
            gsap.set(".choice", { autoAlpha: 0, y: 20 });

            gsap
                .timeline()
                .to(counter, {
                    value: 100,
                    duration: 3,
                    ease: "power1.inOut",
                    onUpdate: () => setCount(Math.round(counter.value)),
                })
                .to(".counter", { autoAlpha: 0, duration: 0.5, delay: 0.3 })
                .to(".keyhole", { autoAlpha: 1, scale: 1, duration: 1, ease: "power2.out" })
                .to(".choice", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }, "-=0.4");
        }, root);

        return () => ctx.revert();
    }, []);

    const handleChoice = (withSound) => {
        if (exiting.current) return;
        exiting.current = true;

        onEnter(withSound);

        gsap
            .timeline({ onComplete })
            .to(".choice", { autoAlpha: 0, duration: 0.4 })
            .to(".keyhole", { scale: 30, duration: 1.6, ease: "power3.in" }, "<")
            .to(root.current, { autoAlpha: 0, duration: 0.5 }, "-=0.4");
    };

    const hundreds = Math.floor(count / 100);
    const tens = Math.floor((count % 100) / 10);
    const ones = count % 10;

    return (
        <div ref={root} className="fixed inset-0 z-50 overflow-hidden bg-cream">
            <div className="counter absolute bottom-0 left-4 flex font-display text-[11.5vw] leading-none text-forest">
                <Digit value={hundreds} />
                <Digit value={tens} />
                <Digit value={ones} />
                <span>%</span>
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="keyhole relative w-[min(32rem,90vw)]">
                    <div
                        className="absolute inset-[22%] bg-black"
                        style={{ clipPath: "polygon(50% 0%, 80% 35%, 80% 100%, 20% 100%, 20% 35%)" }}
                    />
                    <img
                        src="/images/preloader/key-hole-1.webp"
                        alt="Keyhole"
                        className="relative w-full"
                    />
                </div>
            </div>

            <div className="absolute bottom-[10vh] left-1/2 flex -translate-x-1/2 flex-col items-center gap-4">
                <button
                    onClick={() => handleChoice(true)}
                    className="choice h-16 w-[21rem] cursor-pointer bg-forest text-3xl text-cream md:h-11 md:w-56 md:text-base"
                >
                    Discover the Stay
                </button>
                <button
                    onClick={() => handleChoice(false)}
                    className="choice h-16 w-[20rem] cursor-pointer border-2 border-forest text-3xl text-forest md:h-10 md:w-56 md:text-base"
                >
                    Silent Entrance
                </button>
            </div>
        </div>
    );
}