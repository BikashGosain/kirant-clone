export default function Header({ playing, onToggleSound }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between p-5">
      <button onClick={onToggleSound} aria-label="Toggle sound" className="cursor-pointer">
        <img src={playing ? "/icons/volume.png" : "/icons/mute.png"} alt="" className="h-6 w-6" />
      </button>

      <a href="/" className="absolute left-1/2 -translate-x-1/2">
        <img src="/icons/yellowIcon.png" alt="Kirant" className="h-12" />
      </a>
    </header>
  );
}