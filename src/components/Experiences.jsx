const ITEMS = [
  { title: "Wellness & Spa", image: "/images/wellness/meditation-1.webp" },
  { title: "Exquisite Dining", image: "/images/dining/dining-1.webp" },
];

export default function Experiences() {
  return (
    <section className="grid md:grid-cols-2">
      {ITEMS.map((item) => (
        <div key={item.title} className="group relative h-[70vh] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <h2 className="font-display text-4xl text-cream md:text-6xl">{item.title}</h2>
          </div>
        </div>
      ))}
    </section>
  );
}