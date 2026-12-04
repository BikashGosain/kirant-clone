import { useEffect, useState } from "react";

const LINKS = ["Home", "About", "Rooms & Suites", "Wellness & Spa", "Dining", "History", "Gallery", "Contact"];

export default function Header({ playing, onToggleSound }) {
  const [visible, setVisible] = useState(true);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let timer;

    const onScroll = () => {
      const y = window.scrollY;
      if (y === lastY) return;

      const down = y > lastY;
      lastY = y;
      clearTimeout(timer);

      setVisible(!down || y < 10);
      setSolid(!down && y >= 10);
      if (!down) timer = setTimeout(() => setSolid(false), 1500);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between p-5 transition-all duration-500 ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${solid ? "bg-black" : "bg-transparent"}`}
      >
        <button onClick={onToggleSound} aria-label="Toggle sound" className="cursor-pointer">
          <img src={playing ? "/icons/volume.png" : "/icons/mute.png"} alt="" className="h-8 w-8 brightness-0 invert" />
        </button>

        <a href="/" className="absolute left-1/2 -translate-x-1/2">
          <img src="/icons/yellowIcon.png" alt="Kirant" className="h-12" />
        </a>

        <button onClick={() => setOpen(true)} aria-label="Open menu" className="flex cursor-pointer flex-col gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="block h-0.5 w-8 bg-white" />
          ))}
        </button>
      </header>

      {open && (
        <nav className="fixed inset-0 z-45 flex flex-col items-center justify-center gap-5 bg-black text-cream">
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-5 top-5 cursor-pointer text-4xl">
            ×
          </button>
          {LINKS.map((link) => (
            <a key={link} href="#" onClick={() => setOpen(false)} className="font-display text-3xl">
              {link}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}