import { Hero } from "@/components/sections/Hero";
import { FeaturedItems } from "@/components/sections/FeaturedItems";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { OrderCTA } from "@/components/sections/OrderCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedItems />
      <div className="checkerboard-yellow h-4 opacity-30" />
      <AboutTeaser />
      <div className="checkerboard h-4 opacity-20" />
      <OrderCTA />
    </>
  );
}
