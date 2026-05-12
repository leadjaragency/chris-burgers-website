"use client";

import { useState } from "react";
import { menuCategories } from "@/data/menu";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const active = menuCategories.find((c) => c.id === activeCategory)!;

  const hasCombo = active.items.some((i) => i.comboPrice);

  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <div className="bg-brand-dark py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="checkerboard w-full h-full" />
        </div>
        <div className="relative">
          <div className="inline-block bg-brand-yellow text-brand-dark font-body font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Fresh Every Day
          </div>
          <h1 className="font-heading text-6xl text-white">
            Our <span className="text-brand-yellow">Menu</span>
          </h1>
          <p className="font-body text-white/60 mt-3 max-w-sm mx-auto text-base">
            Open Mon–Fri 6am–3pm &nbsp;·&nbsp; Saturday 9am–2pm
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Category tabs — scrollable on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-10 scrollbar-none">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-sm transition-all ${
                activeCategory === cat.id
                  ? "bg-brand-red text-white shadow-lg scale-105"
                  : "bg-brand-gray text-brand-dark hover:bg-brand-gray-mid"
              }`}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Active category */}
        <div>
          {/* Category header */}
          <div className="flex items-center gap-3 mb-3">
            <h2 className="font-heading text-4xl text-brand-dark">{active.label}</h2>
          </div>

          {/* Combo note */}
          {active.comboNote && (
            <div className="mb-6 p-3 bg-brand-yellow/10 border border-brand-yellow/30 rounded-xl">
              <p className="font-body text-sm text-brand-dark/70">
                <span className="font-semibold text-brand-dark">Combo includes: </span>
                {active.comboNote.split("|").map((part, i) => (
                  <span key={i}>
                    {i > 0 && <span className="mx-2 text-brand-dark/30">|</span>}
                    {part.trim()}
                  </span>
                ))}
              </p>
            </div>
          )}

          {/* Column headers for combo items */}
          {hasCombo && (
            <div className="grid grid-cols-[1fr_90px_90px] gap-2 px-5 mb-2">
              <span />
              <span className="font-body text-xs font-semibold text-brand-dark/50 text-right uppercase tracking-wide">
                Burger
              </span>
              <span className="font-body text-xs font-semibold text-brand-red/70 text-right uppercase tracking-wide">
                Combo
              </span>
            </div>
          )}

          {/* Items */}
          <div className="space-y-2">
            {active.items.map((item) => (
              <div
                key={item.name}
                className={`group flex items-center gap-3 p-4 rounded-2xl border-2 border-brand-gray-mid bg-white hover:border-brand-yellow hover:shadow-md transition-all ${
                  hasCombo ? "grid grid-cols-[1fr_90px_90px]" : "flex"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-heading text-lg text-brand-dark group-hover:text-brand-red transition-colors">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="text-xs bg-brand-red text-white font-body font-semibold px-2 py-0.5 rounded-full">
                        Popular
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="font-body text-sm text-brand-dark/55 leading-snug mt-0.5">
                      {item.description}
                    </p>
                  )}
                  {item.note && (
                    <p className="font-body text-xs text-brand-dark/40 italic mt-0.5">{item.note}</p>
                  )}
                </div>

                {hasCombo ? (
                  <>
                    <div className="text-right font-heading text-lg text-brand-dark">
                      {item.price}
                    </div>
                    <div className="text-right font-heading text-lg text-brand-red">
                      {item.comboPrice ?? "—"}
                    </div>
                  </>
                ) : (
                  <div className="shrink-0 font-heading text-lg text-brand-red">
                    {item.price}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
