const STATS = [
  { value: "40", unit: "Keys", text: "Luxurious Rooms & Private Villas" },
  { value: "10", unit: "Acres", text: "Pristine Himalayan Foothills Sanctuary" },
  { value: "03", unit: "Venues", text: "Bespoke Organic Fine Dining Realms" },
  { value: "360°", unit: "Views", text: "Panoramic Himalayan Mountain Vistas" },
];

export default function Welcome() {
  return (
    <section className="bg-cream px-6 py-24 text-forest">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <h2 className="font-display text-4xl md:text-6xl">A Legendary Welcome Every Time</h2>
          <p>
            Welcome to Kirant Hotel, where creativity meets functionality to craft spaces that
            inspire. With a passion for design and a commitment to excellence, we transform
            ordinary spaces into extraordinary experiences.
          </p>
          <p>
            From our architectural spaces that honor local craft to our meticulously designed
            culinary and wellness journeys, we invite you to immerse yourself in a legacy of
            warmth and unforgettable elegance.
          </p>
          <a href="#" className="border-2 border-forest px-6 py-2">About Us</a>
        </div>

        <img src="/images/about/reception-3.webp" alt="Kirant reception" className="w-full" />
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.unit}>
            <p className="font-display text-5xl md:text-7xl">{s.value}</p>
            <p className="font-display text-2xl">{s.unit}</p>
            <p className="mt-2 text-sm">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}