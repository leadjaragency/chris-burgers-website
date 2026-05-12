import Link from "next/link";
import { restaurant } from "@/data/config";
import { Logo } from "@/components/ui/Logo";
import { PhoneIcon, MapPinIcon, FacebookIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="checkerboard h-3 opacity-20" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="mb-5">
            <Logo size="sm" variant="light" />
          </div>
          <p className="font-body text-sm text-white/70 leading-relaxed">
            Calgary&apos;s favourite diner serving hearty breakfasts and juicy
            burgers every morning at 7635 44 St SE.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href={restaurant.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-brand-yellow text-xl mb-5">Hours</h3>
          <ul className="space-y-2.5">
            {restaurant.hours.map((h) => (
              <li key={h.days} className="font-body text-sm flex justify-between gap-4">
                <span className="text-white/70">{h.days}</span>
                <span className={h.time === "Closed" ? "text-brand-red font-semibold" : "text-white font-medium"}>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-brand-yellow text-xl mb-5">Contact</h3>
          <ul className="space-y-4">
            <li>
              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-white/70 hover:text-brand-yellow transition-colors font-body text-sm"
              >
                <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{restaurant.address}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${restaurant.phone}`}
                className="flex items-center gap-2.5 text-white/70 hover:text-brand-yellow transition-colors font-body text-sm"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span>{restaurant.phoneDisplay}</span>
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-2 flex-wrap">
            {["Dine-in", "Takeaway", "Free Parking"].map((a) => (
              <span
                key={a}
                className="text-xs px-2.5 py-1 rounded-full border border-white/20 text-white/60 font-body"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center">
        <p className="font-body text-xs text-white/40">
          © {new Date().getFullYear()} Chris Breakfast &amp; Burgers — Calgary, AB
        </p>
      </div>
    </footer>
  );
}
