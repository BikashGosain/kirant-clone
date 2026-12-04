import { useState } from "react";

const ROOMS = [
  { name: "Double Room", image: "double-bedroom-3" },
  { name: "Twin Room", image: "twin-bedroom-1" },
  { name: "Single Room", image: "single-bedroom-1" },
  { name: "King Queen Room", image: "king-queen-bedroom-1" },
  { name: "Double Bedroom Suite", image: "double-bedroom-suite-3" },
  { name: "Double Bedroom Rooftop Suite", image: "double-bedroom-suite-1" },
];

export default function Rooms() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative h-screen overflow-hidden">
      {ROOMS.map((room, i) => (
        <img
          key={room.name}
          src={`/images/rooms/${room.image}.webp`}
          alt={room.name}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="absolute inset-0 flex flex-col items-center justify-end gap-5 bg-black/30 p-6">
        <h3 className="text-center font-display text-4xl md:text-6xl">{ROOMS[active].name}</h3>
        <button className="cursor-pointer bg-cream px-6 py-2 text-forest">Reserve Now</button>

        <div className="flex max-w-full gap-2 overflow-x-auto">
          {ROOMS.map((room, i) => (
            <button
              key={room.name}
              onClick={() => setActive(i)}
              aria-label={room.name}
              className={`shrink-0 cursor-pointer border-2 ${i === active ? "border-cream" : "border-transparent"}`}
            >
              <img src={`/images/rooms/${room.image}.webp`} alt="" className="h-14 w-20 object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}