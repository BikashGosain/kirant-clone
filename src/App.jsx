import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Preloader from "./components/Preloader";

export default function App() {
  const [loading, setLoading] = useState(true);
  const audioRef = useRef(null);

  const handleEnter = useCallback((withSound) => {
    if (withSound) {
      const audio = new Audio("/audios/bgm.mp3");
      audio.loop = true;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }
  }, []);

  const handleComplete = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    const lenis = new Lenis();
    let id;
    const raf = (time) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      {loading && <Preloader onEnter={handleEnter} onComplete={handleComplete} />}
      <main className="min-h-screen bg-black text-white"></main>
    </>
  );
}