import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import ScrollIndicator from "./components/ScrollIndicator";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Rooms from "./components/Rooms";
import Welcome from "./components/Welcome";
import Experiences from "./components/Experiences";
import Reels from "./components/Reels";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(
  !sessionStorage.getItem("preloaderShown")
);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.warn("Audio playback failed:", error);
      });
    }
  };

  const toggleSound = () =>
    audioRef.current.paused ? playAudio() : audioRef.current.pause();

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    if (loading) return;

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
        <audio
            ref={audioRef}
            src="/audios/bgm.mp3"
            loop
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
        />

        {!loading && (
            <Header
                playing={playing}
                onToggleSound={toggleSound}
            />
        )}

        {!loading && <ScrollIndicator />}

        <main className="relative z-10 min-h-screen bg-black text-white">
            <Hero />
            <Intro />
            <Rooms />
            <Welcome />
            <Experiences />
            <Reels />
            <Reviews />
        </main>

        <Footer />

        {loading && (
            <Preloader
                onEnter={(withSound) => withSound && playAudio()}
                onComplete={() => {
                    sessionStorage.setItem("preloaderShown", "true");
                    setLoading(false);
                }}
            />
        )}
    </>
);
}