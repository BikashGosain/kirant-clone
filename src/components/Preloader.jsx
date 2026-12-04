import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const KEYHOLE = "/images/preloader/key-hole-1.webp";
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
// shape of the opening, in % of the brass hexagon (measured from your recording)
const HOLE = "50,19 67,27.5 67,43.5 59,50 64,75 50,82 36,75 41,50 33,43.5 33,27.5";
const HOLE_PATH = `M${HOLE.split(" ").join("L")}Z`;

function Digit({ value }) {
    return (
        <span className="inline-block h-[1em] overflow-hidden">
            <span
                className="flex flex-col transition-transform duration-300 ease-out"
                style={{ transform: `translateY(-${value * 10}%)` }}
            >
                {DIGITS.map((d) => (
                    <span key={d} className="block h-[1em] leading-[1em]">{d}</span>
                ))}
            </span>
        </span>
    );
}

// finds where the hexagon sits inside the image, ignoring transparent margins
function measure(img) {
    const { naturalWidth: w, naturalHeight: h } = img;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const { data } = ctx.getImageData(0, 0, w, h);

    let left = w, top = h, right = 0, bottom = 0;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 200) {
                left = Math.min(left, x);
                right = Math.max(right, x);
                top = Math.min(top, y);
                bottom = Math.max(bottom, y);
            }
        }
    }

    return {
        left: `${(left / w) * 100}%`,
        top: `${(top / h) * 100}%`,
        width: `${((right - left + 1) / w) * 100}%`,
        height: `${((bottom - top + 1) / h) * 100}%`,
    };
}

export default function Preloader({ onEnter, onComplete }) {
    const root = useRef(null);
    const exiting = useRef(false);
    const [count, setCount] = useState(0);
    const [box, setBox] = useState(null);

    useEffect(() => {
        const img = new Image();
        img.onload = () => setBox(measure(img));
        img.src = KEYHOLE;
    }, []);

    useEffect(() => {
        const counter = { value: 0 };

        const ctx = gsap.context(() => {
            gsap.set(".key-img, .choice", { autoAlpha: 0 });

            gsap
                .timeline()
                .to(counter, {
                    value: 99,
                    duration: 3,
                    ease: "power1.inOut",
                    onUpdate: () => setCount(Math.round(counter.value)),
                })
                .to(".counter", { autoAlpha: 0, duration: 0.5, delay: 0.3 })
                .to(".key-img, .choice", { autoAlpha: 1, duration: 0.8 })
                .to(".cover", { fill: "#000000", duration: 0.8 }, "<");
        }, root);

        return () => ctx.revert();
    }, []);

    const handleChoice = (withSound) => {
        if (exiting.current || !box) return;
        exiting.current = true;
        onEnter(withSound);

        const q = gsap.utils.selector(root);

        gsap
            .timeline({ onComplete })
            .fromTo(
                q(".wipe"),
                { clipPath: "polygon(0% 0%, 170% 0%, 0% 250%)" },
                { clipPath: "polygon(0% 0%, 0% 0%, 0% 0%)", duration: 1, ease: "none" }
            )
            .to(q(".choice"), { autoAlpha: 0, duration: 0.3 }, 0.5)
            .to(q(".keyhole"), { scale: 30, duration: 1.6, ease: "power3.in" }, 0.9)
            .to(root.current, { autoAlpha: 0, duration: 0.5 }, "-=0.4");
    };

    const hundreds = Math.floor(count / 100);
    const tens = Math.floor((count % 100) / 10);
    const ones = count % 10;

    return (
        <div ref={root} className={`fixed inset-0 z-50 overflow-hidden ${box ? "" : "bg-cream"}`}>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="keyhole relative w-[min(32rem,90vw)]">
                    {/* cream background with a see-through hole */}
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute overflow-visible" style={box ?? { opacity: 0 }}>
                        <path d={`M-3000,-3000H3100V3100H-3000Z ${HOLE_PATH}`} fillRule="evenodd" className="fill-cream" />
                    </svg>

                    {/* black filling, wiped away on click */}
                    <div className="wipe absolute" style={box ?? { opacity: 0 }}>
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                            <polygon points={HOLE} className="cover fill-cream" />
                        </svg>
                    </div>

                    <img src={KEYHOLE} alt="Keyhole" className="key-img relative w-full" />
                </div>
            </div>

            <div className="counter absolute bottom-0 left-4 flex font-display text-[11.5vw] leading-none text-forest">
                <Digit value={hundreds} />
                <Digit value={tens} />
                <Digit value={ones} />
                <span>%</span>
            </div>

            <div className="absolute bottom-[10vh] left-1/2 flex -translate-x-1/2 flex-col items-center gap-4">
                <button
                    onClick={() => handleChoice(true)}
                    className="choice h-16 w-[21rem] max-w-[90vw] cursor-pointer bg-forest text-3xl text-cream transition-colors duration-300 hover:bg-forest/90 md:h-11 md:w-56 md:text-base"
                >
                    Discover the Stay
                </button>
                <button
                    onClick={() => handleChoice(false)}
                    className="choice h-16 w-[20rem] max-w-[90vw] cursor-pointer border-2 border-forest text-3xl text-forest transition-colors duration-300 hover:bg-forest hover:text-cream md:h-11 md:w-56 md:text-base"
                >
                    Silent Entrance
                </button>
            </div>
        </div>
    );
}