"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { restaurant } from "@/data/config";
import { PhoneIcon, MapPinIcon, ClockIcon, StarIcon, ChevronRightIcon } from "@/components/ui/Icons";

const sliderImages = [
  { src: "/images/19.jpg", alt: "Fresh food at Chris Breakfast & Burgers" },
  { src: "/images/21.jpg", alt: "Delicious burgers at Chris Breakfast & Burgers" },
  { src: "/images/23.jpg", alt: "Chris Breakfast & Burgers kitchen" },
];

export function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-brand-dark overflow-hidden min-h-[88vh] flex items-center">
      <div className="absolute inset-0 opacity-5">
        <div className="checkerboard w-full h-full" />
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/5 skew-x-[-8deg] translate-x-12 hidden lg:block" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full">
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-body font-semibold text-sm px-4 py-2 rounded-full mb-7">
            <StarIcon className="w-3.5 h-3.5" />
            <span>{restaurant.rating} / 5 &mdash; Calgary&apos;s Top Diner</span>
          </div>

          <h1 className="font-heading text-6xl sm:text-7xl lg:text-8xl text-white leading-none mb-5">
            Calgary&apos;s{" "}
            <span className="text-brand-yellow">Favourite</span>{" "}
            Diner
          </h1>

          <p className="font-body text-white/65 text-lg mb-9 leading-relaxed max-w-md">
            Juicy burgers, epic breakfasts, and pure diner love — made fresh every morning.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-brand-red text-white font-body font-semibold px-7 py-3.5 rounded-full hover:bg-brand-red-dark transition-colors text-base shadow-lg"
            >
              View Menu <ChevronRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-body font-semibold px-7 py-3.5 rounded-full hover:bg-brand-yellow-light transition-colors text-base shadow-lg"
            >
              <MapPinIcon className="w-4 h-4" /> Find Us
            </Link>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <div className="font-heading text-3xl text-brand-yellow">{restaurant.rating}</div>
              <div className="font-body text-xs text-white/45 uppercase tracking-widest mt-0.5">Star Rating</div>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <div className="font-heading text-3xl text-brand-yellow">{restaurant.reviewCount}+</div>
              <div className="font-body text-xs text-white/45 uppercase tracking-widest mt-0.5">Reviews</div>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <div className="font-heading text-3xl text-brand-yellow">$10</div>
              <div className="font-body text-xs text-white/45 uppercase tracking-widest mt-0.5">Starts at (CAD)</div>
            </div>
          </div>
        </div>

        {/* Right: Image Slider */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden h-[420px] shadow-2xl">
            {sliderImages.map((img, i) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                  i === current ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Dot indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {sliderImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-brand-yellow scale-125" : "bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Open badge */}
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-red rounded-full flex flex-col items-center justify-center text-white shadow-xl rotate-12 border-2 border-brand-yellow/40">
            <span className="font-heading text-base leading-none">Open</span>
            <span className="font-body text-xs leading-none opacity-80 mt-0.5">6:00 AM</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-brand-red/90 backdrop-blur-sm py-3 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-6 font-body text-sm text-white">
          <span className="flex items-center gap-2">
            <ClockIcon className="w-3.5 h-3.5 opacity-80" />
            <span>Mon–Fri: 6:00 AM – 3:00 PM &nbsp;|&nbsp; Sat: 9:00 AM – 2:00 PM</span>
          </span>
          <span className="flex items-center gap-2">
            <MapPinIcon className="w-3.5 h-3.5 opacity-80" />
            <span>7635 44 St SE Bay 1, Calgary, AB</span>
          </span>
          <a href={`tel:${restaurant.phone}`} className="flex items-center gap-2 hover:text-brand-yellow transition-colors font-semibold">
            <PhoneIcon className="w-3.5 h-3.5" />
            <span>{restaurant.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
