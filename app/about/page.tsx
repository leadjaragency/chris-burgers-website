import Link from "next/link";
import { restaurant } from "@/data/config";
import { CheckIcon, StarIcon } from "@/components/ui/Icons";

const values = [
  { title: "Made Fresh Daily", desc: "Every dish is made to order with fresh ingredients every morning." },
  { title: "Community First", desc: "We're proud to be a local Calgary favourite, not a chain." },
  { title: "Great Value", desc: "Big portions, real food, priced right. From $10 per person." },
  { title: "4.9-Star Rated", desc: `Over ${restaurant.reviewCount} Google reviews from happy, well-fed customers.` },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-brand-yellow py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="checkerboard-yellow w-full h-full" />
        </div>
        <div className="relative">
          <h1 className="font-heading text-6xl text-brand-dark">
            About <span className="text-brand-red">Us</span>
          </h1>
          <p className="font-body text-brand-dark/65 mt-3 max-w-sm mx-auto text-base">
            The story behind Calgary&apos;s most beloved diner.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="inline-block bg-brand-red/10 text-brand-red font-body font-semibold text-xs px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider">
              Our Story
            </div>
            <h2 className="font-heading text-5xl text-brand-dark mb-6 leading-tight">
              Built on Good Food &amp; <span className="text-brand-red">Good People</span>
            </h2>
            <p className="font-body text-brand-dark/65 leading-relaxed mb-4">
              Chris Burger &amp; Breakfast started with a simple belief: everyone deserves a great meal to start their day. Located in Calgary&apos;s SE at 7635 44 St SE, we serve the community with hearty breakfasts and juicy burgers that keep people coming back.
            </p>
            <p className="font-body text-brand-dark/65 leading-relaxed mb-4">
              Our menu is crafted with real ingredients — no shortcuts, no gimmicks. Whether it&apos;s our legendary XL Breakfast, Breakfast Poutine, or the Chris Triple Cheeseburger, every bite tells you we mean business.
            </p>
            <p className="font-body text-brand-dark/65 leading-relaxed">
              We&apos;re proud of our 4.9-star rating and {restaurant.reviewCount}+ reviews from Calgary locals who trust us to fuel their mornings.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-3xl overflow-hidden h-64 w-full">
              <img
                src="/images/about us.JPG"
                alt="Chris Breakfast & Burgers storefront"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden h-36">
                <img
                  src="/images/20.jpg"
                  alt="Signature burger"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-36">
                <img
                  src="/images/22.jpg"
                  alt="Storefront"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-brand-red/65 flex flex-col items-center justify-center text-white">
                  <div className="flex items-center gap-1">
                    <StarIcon className="w-5 h-5 text-brand-yellow" />
                    <span className="font-heading text-3xl">{restaurant.rating}</span>
                  </div>
                  <div className="font-body text-xs text-white/80">{restaurant.reviewCount}+ Reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Photo strip */}
        <div className="grid grid-cols-3 gap-3 mb-16">
          <div className="rounded-2xl overflow-hidden h-48">
            <img src="/images/18.jpg" alt="Storefront" className="w-full h-full object-cover object-top" />
          </div>
          <div className="rounded-2xl overflow-hidden h-48">
            <img src="/images/20.jpg" alt="Interior" className="w-full h-full object-cover object-center" />
          </div>
          <div className="rounded-2xl overflow-hidden h-48">
            <img src="/images/22.jpg" alt="Drinks fridge" className="w-full h-full object-cover object-center" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="font-heading text-4xl text-center text-brand-dark mb-10">
            Why Calgary <span className="text-brand-yellow">Loves</span> Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="p-6 bg-brand-gray rounded-2xl border-2 border-transparent hover:border-brand-yellow transition-all">
                <div className="w-8 h-8 rounded-full bg-brand-red/10 flex items-center justify-center mb-4">
                  <CheckIcon className="w-4 h-4 text-brand-red" />
                </div>
                <h3 className="font-heading text-lg text-brand-dark mb-2">{v.title}</h3>
                <p className="font-body text-sm text-brand-dark/55 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-dark rounded-3xl p-10 text-center">
          <h3 className="font-heading text-3xl text-brand-yellow mb-6">What We Offer</h3>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {restaurant.amenities.map((a) => (
              <span key={a} className="inline-flex items-center gap-1.5 text-sm font-body font-medium bg-white/10 text-white px-4 py-2 rounded-full">
                <CheckIcon className="w-3.5 h-3.5 text-brand-yellow" />
                {a}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/menu" className="bg-brand-red text-white font-body font-semibold px-6 py-3 rounded-full hover:bg-brand-red-dark transition-colors">
              View Our Menu
            </Link>
            <Link href="/contact" className="bg-brand-yellow text-brand-dark font-body font-semibold px-6 py-3 rounded-full hover:bg-brand-yellow-light transition-colors">
              Find Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
