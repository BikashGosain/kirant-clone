import { useEffect, useState } from "react";

const LINKS = [
  { label: "History", href: "#history", area: "history" },
  { label: "Wellness & Spa", href: "#wellness", area: "wellness" },
  { label: "Dining", href: "#dining", area: "dining" },
  { label: "Rooms & Suites", href: "#rooms", area: "rooms" },
  { label: "Contact", href: "#contact", area: "contact" },
  { label: "Home", href: "#home", area: "home" },
  { label: "About", href: "#about", area: "about" },
  { label: "Gallery", href: "#gallery", area: "gallery" },
];

export default function Header({ playing, onToggleSound }) {
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (y === lastY) return;

      const down = y > lastY;
      lastY = y;

      setVisible(!down || y < 10);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] flex h-[84px] items-center justify-between bg-black px-6 py-4 transition-transform duration-500 lg:px-[6.3vw] ${
          visible || open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button
          onClick={onToggleSound}
          aria-label="Toggle sound"
          className="cursor-pointer"
        >
          <img
            src={playing ? "/icons/volume.png" : "/icons/mute.png"}
            alt=""
            className="h-6 w-6 brightness-0 invert"
          />
        </button>

        <a
          href="/"
          aria-label="Kirant home"
          className="absolute left-1/2 -translate-x-1/2"
        >
          <img
            src="/icons/yellowIcon.png"
            alt="Kirant"
            className="h-12 w-auto"
          />
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-8 cursor-pointer flex-col items-center justify-center"
        >
          {open ? (
            <span className="text-[36px] font-light leading-none text-white">
              ×
            </span>
          ) : (
            <span className="flex flex-col gap-[7px]">
              <span className="h-[2px] w-[30px] bg-white" />
              <span className="h-[2px] w-[30px] bg-white" />
              <span className="h-[2px] w-[30px] bg-white" />
            </span>
          )}
        </button>
      </header>

      <nav
        className={`fixed inset-0 z-[60] overflow-y-auto bg-black text-cream transition-all duration-500 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-3 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex min-h-screen flex-col items-center justify-center px-5 pb-20 pt-[105px]">
          <div className="menu-grid">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                style={{ gridArea: link.area }}
                className="menu-tile flex items-center justify-center text-center uppercase tracking-[0.04em] text-white/45 transition-colors duration-300 hover:text-cream"
              >
                {link.label}
              </a>
            ))}

            <div className="menu-line rooms-line" />
            <div className="menu-line home-line" />
          </div>

          <p className="mt-16 text-center text-[10px] tracking-[0.12em] text-white/60">
            TAP ON ROOM TO NAVIGATE TO THAT PAGE
          </p>
        </div>
      </nav>

      <style>{`
        .menu-grid {
          display: grid;
          width: min(80vw, 1360px);
          height: min(65vh, 645px);
          min-height: 420px;
          grid-template-columns: 1.1fr 2.65fr 1.25fr 2.65fr 1.1fr;
          grid-template-rows: 1.15fr 5px 1.15fr 1.15fr;
          grid-template-areas:
            "history wellness wellness dining gallery"
            "history roomsLine roomsLine homeLine gallery"
            "history rooms contact home gallery"
            "history rooms about home gallery";
          gap: 3px;
        }

        .menu-tile {
          border: 3px double #777;
          font-size: 14px;
        }

        .menu-line {
          border: 3px double #777;
        }

        .rooms-line {
          grid-area: roomsLine;
        }

        .home-line {
          grid-area: homeLine;
        }

        @media (max-width: 767px) {
          .menu-grid {
            width: 100%;
            height: auto;
            min-height: 0;
            grid-template-columns: 1fr 1fr;
            grid-template-rows: repeat(4, minmax(110px, 1fr));
            grid-template-areas:
              "home rooms"
              "wellness dining"
              "about history"
              "gallery contact";
            gap: 5px;
          }

          .menu-line {
            display: none;
          }

          .menu-tile {
            min-height: 110px;
            font-size: 11px;
          }
        }
      `}</style>
    </>
  );
}
