import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/Icons";

const featured = [
  {
    name: "XL Breakfast",
    category: "Breakfast",
    desc: "2 eggs, hash brown, 3 bacon, 2 sausage, 2 toast & drink.",
    price: "$18",
    accent: "bg-brand-red",
    img: "/images/18.jpg",
    imgClass: "object-cover object-center",
  },
  {
    name: "Breakfast Bowl",
    category: "Breakfast",
    desc: "Eggs, home fries, peppers, onions and your favourite toppings.",
    price: "$15",
    accent: "bg-brand-yellow",
    img: "/images/20.jpg",
    imgClass: "object-cover object-center",
  },
  {
    name: "Chris Triple Cheeseburger",
    category: "Burgers",
    desc: "3 patties, 3 bacon, 3 cheese. The house legend.",
    price: "$20 / $26 combo",
    accent: "bg-brand-red",
    img: "/images/21.jpg",
    imgClass: "object-cover object-top",
  },
  {
    name: "Loaded Poutine",
    category: "Poutine",
    desc: "Fries, cheese curds, rich gravy, loaded your way.",
    price: "From $16",
    accent: "bg-brand-yellow",
    img: "/images/22.jpg",
    imgClass: "object-cover object-center",
  },
];

export function FeaturedItems() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-block bg-brand-yellow/20 text-brand-dark font-body font-semibold text-xs px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            Customer Favourites
          </div>
          <h2 className="font-heading text-5xl sm:text-6xl text-brand-dark">
            Must-Try <span className="text-brand-red">Dishes</span>
          </h2>
          <p className="font-body text-brand-dark/55 mt-3 text-base max-w-md mx-auto">
            From sunrise to midday — the dishes Calgary keeps coming back for.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((item) => (
            <div
              key={item.name}
              className="group bg-brand-gray rounded-2xl overflow-hidden border-2 border-transparent hover:border-brand-yellow hover:shadow-xl transition-all duration-300"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${item.imgClass}`}
                />
              </div>
              <div className="p-5 relative">
                <div className={`absolute top-0 left-5 right-5 h-0.5 ${item.accent}`} />
                <div className="text-xs font-body font-semibold text-brand-dark/55 uppercase tracking-wide mb-2">
                  {item.category}
                </div>
                <h3 className="font-heading text-xl text-brand-dark mb-1.5 group-hover:text-brand-red transition-colors leading-tight">
                  {item.name}
                </h3>
                <p className="font-body text-sm text-brand-dark/55 leading-relaxed mb-3">
                  {item.desc}
                </p>
                <div className="font-heading text-xl text-brand-red">{item.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-brand-red text-white font-body font-semibold px-8 py-3.5 rounded-full hover:bg-brand-red-dark transition-colors text-base shadow-lg"
          >
            See Full Menu <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
