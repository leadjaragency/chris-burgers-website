import Link from "next/link";
import { restaurant } from "@/data/config";
import { CheckIcon, StarIcon } from "@/components/ui/Icons";

export function AboutTeaser() {
  return (
    <section className="py-20 bg-brand-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Photos */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden h-80 w-full">
            <img
              src="/images/about us.JPG"
              alt="Chris Breakfast & Burgers storefront"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Storefront inset */}
          <div className="absolute bottom-4 right-4 w-36 h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
            <img
              src="/images/storefront.jpg"
              alt="Storefront exterior"
              className="w-full h-full object-cover object-top"
            />
          </div>
          {/* Rating badge */}
          <div className="absolute -top-5 -left-4 bg-brand-red text-white rounded-2xl px-5 py-4 shadow-xl">
            <div className="flex items-center gap-1.5">
              <StarIcon className="w-5 h-5 text-brand-yellow" />
              <span className="font-heading text-2xl">{restaurant.rating}</span>
            </div>
            <div className="font-body text-xs text-white/75 mt-0.5">{restaurant.reviewCount}+ Google Reviews</div>
          </div>
        </div>

        {/* Right: Text */}
        <div>
          <div className="inline-block bg-brand-red/10 text-brand-red font-body font-semibold text-xs px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider">
            About Us
          </div>
          <h2 className="font-heading text-5xl text-brand-dark leading-tight mb-6">
            Calgary&apos;s Diner with <span className="text-brand-red">Heart &amp; Soul</span>
          </h2>
          <p className="font-body text-brand-dark/65 leading-relaxed mb-4">
            At Chris Burger &amp; Breakfast, we believe every morning deserves a great meal. Nestled in Calgary&apos;s SE, we cook honest, delicious food made with real ingredients.
          </p>
          <p className="font-body text-brand-dark/65 leading-relaxed mb-8">
            Whether you&apos;re stopping in for a hearty breakfast before work or grabbing a burger at lunch, we treat every customer like family.
          </p>

          <div className="flex flex-wrap gap-2 mb-9">
            {restaurant.amenities.map((a) => (
              <span key={a} className="inline-flex items-center gap-1.5 text-sm font-body font-medium bg-white border border-brand-gray-mid text-brand-dark px-3 py-1.5 rounded-full">
                <CheckIcon className="w-3.5 h-3.5 text-brand-red" />
                {a}
              </span>
            ))}
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 bg-brand-dark text-white font-body font-semibold px-6 py-3 rounded-full hover:bg-brand-red transition-colors"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
