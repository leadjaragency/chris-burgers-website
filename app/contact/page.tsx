import { restaurant } from "@/data/config";
import { PhoneIcon, MapPinIcon, FacebookIcon } from "@/components/ui/Icons";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with storefront photo */}
      <div className="relative h-56 overflow-hidden">
        <img
          src="/images/23.jpg"
          alt="Chris Breakfast & Burgers storefront"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-brand-dark/65 flex flex-col items-center justify-center text-center">
          <h1 className="font-heading text-6xl text-white">
            Find <span className="text-brand-yellow">Us</span>
          </h1>
          <p className="font-body text-white/70 mt-2 text-base">
            7635 44 St SE Bay 1, Calgary, AB
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info column */}
          <div className="space-y-6">
            <div className="bg-brand-gray rounded-3xl p-8">
              <h2 className="font-heading text-2xl text-brand-dark mb-6">Hours</h2>
              <ul className="space-y-3">
                {restaurant.hours.map((h) => (
                  <li key={h.days} className="flex justify-between items-center py-2 border-b border-brand-gray-mid last:border-0">
                    <span className="font-body text-sm text-brand-dark/65">{h.days}</span>
                    <span className={`font-body font-semibold text-sm ${h.time === "Closed" ? "text-brand-red" : "text-brand-dark"}`}>
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-gray rounded-3xl p-8">
              <h2 className="font-heading text-2xl text-brand-dark mb-6">Location &amp; Contact</h2>
              <div className="space-y-5">
                <a href={restaurant.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                  <div className="w-9 h-9 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-red transition-colors">
                    <MapPinIcon className="w-4 h-4 text-brand-red group-hover:text-white" />
                  </div>
                  <div>
                    <div className="font-body font-semibold text-sm text-brand-dark group-hover:text-brand-red transition-colors">{restaurant.address}</div>
                    <div className="font-body text-xs text-brand-dark/45 mt-0.5">Open in Google Maps</div>
                  </div>
                </a>

                <a href={`tel:${restaurant.phone}`} className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0 group-hover:bg-brand-red transition-colors">
                    <PhoneIcon className="w-4 h-4 text-brand-red group-hover:text-white" />
                  </div>
                  <div>
                    <div className="font-body font-semibold text-sm text-brand-dark group-hover:text-brand-red transition-colors">{restaurant.phoneDisplay}</div>
                    <div className="font-body text-xs text-brand-dark/45">Tap to call</div>
                  </div>
                </a>

                <a href={restaurant.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0 group-hover:bg-brand-red transition-colors">
                    <FacebookIcon className="w-4 h-4 text-brand-red group-hover:text-white" />
                  </div>
                  <div>
                    <div className="font-body font-semibold text-sm text-brand-dark group-hover:text-brand-red transition-colors">Facebook Page</div>
                    <div className="font-body text-xs text-brand-dark/45">Follow us for updates</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {restaurant.amenities.map((a) => (
                <span key={a} className="text-sm font-body font-medium bg-brand-yellow/15 text-brand-dark px-3 py-1.5 rounded-full border border-brand-yellow/30">
                  {a}
                </span>
              ))}
            </div>
          </div>

          {/* Map + form */}
          <div className="space-y-6">
            {/* Storefront photo with map overlay */}
            <div className="rounded-3xl overflow-hidden h-64 relative">
              <img
                src="/images/23.jpg"
                alt="Chris Breakfast & Burgers storefront"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col items-center justify-end pb-6 gap-3">
                <p className="font-heading text-xl text-white">7635 44 St SE Bay 1</p>
                <a
                  href={restaurant.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-red text-white font-body font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-brand-red-dark transition-colors"
                >
                  <MapPinIcon className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-brand-gray rounded-3xl p-8">
              <h2 className="font-heading text-2xl text-brand-dark mb-6">Send a Message</h2>
              <form action={`mailto:${restaurant.email || "info@chrisburgerandbreakfast.ca"}`} method="get" className="space-y-4">
                <div>
                  <label className="block font-body text-sm font-medium text-brand-dark mb-1.5">Your Name</label>
                  <input type="text" name="name" placeholder="John Smith" className="w-full px-4 py-3 rounded-xl border-2 border-brand-gray-mid bg-white font-body text-sm focus:outline-none focus:border-brand-red transition-colors" />
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-brand-dark mb-1.5">Email Address</label>
                  <input type="email" name="email" placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border-2 border-brand-gray-mid bg-white font-body text-sm focus:outline-none focus:border-brand-red transition-colors" />
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-brand-dark mb-1.5">Message</label>
                  <textarea name="body" rows={4} placeholder="Ask us anything..." className="w-full px-4 py-3 rounded-xl border-2 border-brand-gray-mid bg-white font-body text-sm focus:outline-none focus:border-brand-red transition-colors resize-none" />
                </div>
                <button type="submit" className="w-full bg-brand-red text-white font-body font-semibold py-3.5 rounded-xl hover:bg-brand-red-dark transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
