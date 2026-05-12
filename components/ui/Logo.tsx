interface LogoProps {
  size?: "sm" | "md" | "lg";
  /** "dark" = red Chris + dark sub (on light bg) | "light" = white Chris + white sub (on dark/red bg) */
  variant?: "dark" | "light";
}

export function Logo({ size = "md", variant = "dark" }: LogoProps) {
  const chrisSizes = { sm: "text-3xl", md: "text-4xl", lg: "text-6xl" };
  const subSizes   = { sm: "text-sm",  md: "text-base", lg: "text-xl" };

  const chrisColor = variant === "light" ? "text-white" : "text-brand-red";
  const subColor   = variant === "light" ? "text-white/90" : "text-brand-dark";

  return (
    <div className="flex flex-col items-center leading-none select-none">
      <span
        className={`${chrisSizes[size]} ${chrisColor}`}
        style={{ fontFamily: "var(--font-pacifico), cursive" }}
      >
        Chris
      </span>
      <span
        className={`${subSizes[size]} ${subColor} -mt-1`}
        style={{ fontFamily: "var(--font-satisfy), cursive" }}
      >
        Breakfast &amp; Burgers
      </span>
    </div>
  );
}
