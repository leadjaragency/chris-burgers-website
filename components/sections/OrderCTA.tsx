import { restaurant } from "@/data/config";

const platforms = [
  { name: "DoorDash", color: "bg-[#FF3008] hover:bg-[#e02a06]", href: restaurant.ordering.doordash },
  { name: "SkipTheDishes", color: "bg-[#FF6B00] hover:bg-[#e05e00]", href: restaurant.ordering.skipthedishes },
  { name: "Uber Eats", color: "bg-[#142328] hover:bg-[#0a1518]", href: restaurant.ordering.ubereats },
];

export function OrderCTA() {
  return (
    <section className="py-20 bg-brand-red relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="checkerboard w-full h-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-block bg-brand-yellow text-brand-dark font-body font-semibold text-xs px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
          Order Now
        </div>
        <h2 className="font-heading text-5xl sm:text-6xl text-white mb-4">
          Craving It Right Now?
        </h2>
        <p className="font-body text-white/75 text-lg mb-10 max-w-md mx-auto">
          Order delivery straight to your door through your favourite platform.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {platforms.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className={`${p.color} text-white font-body font-semibold px-10 py-4 rounded-xl text-base transition-all hover:scale-105 shadow-xl`}
            >
              {p.name}
            </a>
          ))}
        </div>

        <p className="font-body text-white/40 text-xs mt-7">
          Delivery platform links will be updated shortly.
        </p>
      </div>
    </section>
  );
}
