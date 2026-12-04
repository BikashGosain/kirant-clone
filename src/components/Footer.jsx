const LINKS = ["Home", "About", "Rooms & Suites", "Wellness & Spa", "Dining", "History", "Gallery", "Contact"];

export default function Footer() {
  return (
    <footer className="sticky bottom-0 bg-black pt-20 text-white">
      <div className="px-6 md:px-[6vw]">
        <div className="grid gap-12 md:grid-cols-[2fr_1.5fr_1fr]">
          <div>
            <h2 className="max-w-xl font-display text-3xl md:text-4xl">
              See how we can help your hotel grow. Get in touch today.
            </h2>
            <a href="#" className="mt-10 inline-block border border-gray-600 px-6 py-3 text-sm font-bold tracking-widest">
              CONTACT US ↗
            </a>
          </div>

          <nav className="grid grid-cols-2 content-start gap-5 text-gray-400">
            {LINKS.map((link) => (
              <a key={link} href="#" className="hover:text-white">{link}</a>
            ))}
          </nav>

          <div className="space-y-3 text-gray-400 md:text-right">
            <h3 className="font-bold tracking-widest text-white">CONNECT</h3>
            <p>Nuwakot, Nepal</p>
            <p>contact@kirant.com</p>
            <p>+977 9876543210</p>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-8 text-sm text-gray-500">
          <p>© 2026 <span className="text-white">Kirant.</span> All rights reserved.</p>
          <p className="flex items-center gap-2">
            Designed & Developed by
            <a href="https://www.webxnepal.com" target="_blank" rel="noreferrer">
              <img src="/images/logo/webx-logo.png" alt="WebX" className="h-6 w-auto" />
            </a>
          </p>
        </div>
      </div>

      <div className="relative isolate mt-24 h-[17vw] overflow-hidden">
        <video src="/videos/golden.mp4" autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 flex justify-center bg-black text-white mix-blend-multiply">
          <span className="font-display text-[20vw] leading-none">KIRANT</span>
        </div>
      </div>
    </footer>
  );
}