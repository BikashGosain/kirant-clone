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
  const total = ROOMS.length;
  const move = (step) => setActive((i) => (i + step + total) % total);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden bg-black">
      {ROOMS.map((room, i) => (
        <img
          key={room.name}
          src={`/images/rooms/${room.image}.webp`}
          alt={room.name}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${
            i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-x-4 bottom-32 bg-[#f9f8f4] p-4 text-forest md:bottom-11 md:left-[6vw] md:right-auto md:w-[29rem]">
        <h3 className="border-b border-gray-200 pb-7 pt-1 font-display text-2xl md:text-3xl">
          {ROOMS[active].name}
        </h3>

        <div className="flex items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-4 pl-1.5">
            {[
              { step: -1, label: "Previous room", icon: "M15 6l-6 6 6 6" },
              { step: 1, label: "Next room", icon: "M9 6l6 6-6 6" },
            ].map((arrow) => (
              <button
                key={arrow.label}
                onClick={() => move(arrow.step)}
                aria-label={arrow.label}
                className="flex size-8 rotate-45 cursor-pointer items-center justify-center border border-gray-300 text-gray-700 transition-colors hover:border-forest hover:bg-forest hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-4 -rotate-45" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d={arrow.icon} />
                </svg>
              </button>
            ))}
          </div>

          <div className="mr-auto flex items-center gap-1.5 md:ml-3">
            {ROOMS.map((room, i) => (
              <button
                key={room.name}
                onClick={() => setActive(i)}
                aria-label={room.name}
                className={`h-1.5 cursor-pointer transition-all duration-300 ${
                  i === active ? "w-4 bg-forest" : "w-1.5 bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button className="shrink-0 cursor-pointer border border-forest px-3 py-2 text-xs transition-colors hover:bg-forest hover:text-white md:px-4 md:text-sm">
            Reserve Now
          </button>
        </div>
      </div>
    </section>
  );
}