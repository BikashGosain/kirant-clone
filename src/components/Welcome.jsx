const STATS = [
  { value: "40", unit: "Keys", text: "Luxurious Rooms & Private Villas" },
  { value: "10", unit: "Acres", text: "Pristine Himalayan Foothills Sanctuary" },
  { value: "03", unit: "Venues", text: "Bespoke Organic Fine Dining Realms" },
  { value: "360°", unit: "Views", text: "Panoramic Himalayan Mountain Vistas" },
];

export default function Welcome() {
  return (
    <section className="bg-white px-6 py-16 md:px-[6vw]">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="flex flex-col items-start gap-4 lg:pr-10">
          <h2 className="max-w-[37rem] font-display text-4xl uppercase leading-[1.05] text-forest md:text-5xl">
            A Legendary Welcome Every Time
          </h2>

          <div className="max-w-[33rem] space-y-5 text-base leading-relaxed text-black md:mt-3 md:text-lg">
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
          </div>

          <a
            href="#"
            className="mt-3 border border-forest bg-forest px-4 py-3 text-white transition-colors hover:bg-transparent hover:text-forest"
          >
            About Us
          </a>
        </div>

        <img
          src="/images/about/reception-3.webp"
          alt="Kirant reception"
          className="aspect-[840/516] w-full object-cover"
        />
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-8">
        {STATS.map((s) => (
          <div
            key={s.unit}
            className="flex min-h-52 flex-col justify-between gap-6 border border-gray-100 bg-[#f9f8f4] p-6 pt-8"
          >
            <p className="flex items-baseline gap-2">
              <span className="font-display text-6xl leading-none text-black xl:text-7xl">{s.value}</span>
              <span className="text-lg text-gray-700">{s.unit}</span>
            </p>
            <p className="text-[15px] leading-relaxed text-gray-600">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}