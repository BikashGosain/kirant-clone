import { useState } from "react";

const REVIEWS = [
  { name: "Aarpana Shrestha", date: "Sep 2025", quote: '"A Himalayan retreat like no other. Standing on the private rooftop terrace looking out at the panoramic peaks of the Annapurna range was pure magic. The attention to detail and authentic warmth of The Kirant sets a new standard for luxury in the hills."' },
  { name: "Rohan Rajbhandari", date: "Oct 2025", quote: '"From the moment we arrived, the Nepalese hospitality was impeccable. The spacious layout and pristine views of the mist-covered valley from our balcony made our stay feel grand. Every architectural detail perfectly blends traditional Kiranti heritage with modern elegance."' },
  { name: "Pooja Adhikari", date: "Nov 2025", quote: '"An unforgettable culinary and wellness journey. The bespoke treatments at the spa using local Himalayan herbs rejuvenated my spirit, while the organic dining options and premium comforts of the suite provided the perfect sanctuary."' },
  { name: "Siddharth Thapa", date: "Dec 2025", quote: '"Waking up to the golden sunrise over the snowy peaks and enjoying a warm, curated dining experience by the fireplace made our anniversary truly magical. The Kirant defines premium mountain hospitality."' },
  { name: "Nisha Chhetri", date: "Jan 2026", quote: '"The perfect cozy getaway to escape the city noise. Sitting by the large glass window with a cup of local Himalayan tea, watching the clouds drift over the pine trees allowed me to completely disconnect. A masterpiece of design and serenity."' },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const total = REVIEWS.length;
  const review = REVIEWS[index];
  const move = (step) => setIndex((i) => (i + step + total) % total);
  const photo = (i) => `/images/reviews/reviews-${i + 1}.webp`;
  const fade = "transition-opacity duration-700 starting:opacity-0";

  return (
    <section className="bg-black px-6 py-16 text-white md:px-[6vw]">
      <h2 className="mx-auto max-w-2xl text-center font-display text-4xl md:text-7xl">
        What Our Guests Are Saying
      </h2>

      <div className="mt-12 grid gap-10 md:grid-cols-[45fr_50fr] md:gap-[5%]">
        <img
          key={index}
          src={photo(index)}
          alt={review.name}
          className={`aspect-[6/5] w-full object-cover ${fade}`}
        />

        <div className="flex flex-col pt-4 md:pt-8">
          <div key={index} className={fade}>
            <p className="text-lg leading-relaxed md:text-2xl">{review.quote}</p>
            <p className="mt-10 text-xl">{review.name}</p>
            <p className="mt-2 text-sm text-gray-400">{review.date}</p>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-10">
            {REVIEWS.map((r, i) => (
              <button
                key={r.name}
                onClick={() => setIndex(i)}
                aria-label={r.name}
                className={`cursor-pointer border p-1 transition-all duration-300 ${
                  i === index ? "border-white" : "border-transparent opacity-50"
                }`}
              >
                <img src={photo(i)} alt="" className="size-10 object-cover md:size-14" />
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between pb-4">
            <span className="text-sm text-gray-400">0{index + 1} / 0{total}</span>
            <div className="flex gap-8 text-2xl">
              <button onClick={() => move(-1)} aria-label="Previous review" className="cursor-pointer">←</button>
              <button onClick={() => move(1)} aria-label="Next review" className="cursor-pointer">→</button>
            </div>
          </div>

          <div className="h-px bg-white/20">
            <div
              className="h-full bg-white transition-[width] duration-700 ease-out"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}