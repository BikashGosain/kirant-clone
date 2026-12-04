const REELS = [0, 2, 3, 4, 5, 6];

export default function Reels() {
  return (
    <section className="bg-black py-24">
      <h2 className="mx-auto mb-12 max-w-3xl px-6 text-center font-display text-3xl text-cream md:text-5xl">
        Each moment is different and that makes them unique.
      </h2>

      <div className="flex snap-x gap-4 overflow-x-auto px-6">
        {REELS.map((n) => (
          <video
            key={n}
            src={`/videos/reel-${n}.mp4`}
            className="aspect-[9/16] w-64 shrink-0 snap-center object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        ))}
      </div>
    </section>
  );
}