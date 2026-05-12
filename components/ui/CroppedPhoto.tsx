"use client";

/**
 * Crops a specific region from a larger screenshot image.
 * xPct / yPct = top-left corner of the crop region as % of full image.
 * wPct / hPct = size of the crop region as % of full image.
 * All values 0–100.
 */
interface CroppedPhotoProps {
  src: string;
  alt: string;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  className?: string;
}

export function CroppedPhoto({
  src,
  alt,
  xPct,
  yPct,
  wPct,
  hPct,
  className = "",
}: CroppedPhotoProps) {
  const scaleX = 100 / wPct;
  const scaleY = 100 / hPct;

  return (
    <div className={`relative overflow-hidden bg-brand-gray-mid ${className}`}>
      <img
        src={src}
        alt={alt}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
        style={{
          position: "absolute",
          width: `${scaleX * 100}%`,
          height: `${scaleY * 100}%`,
          maxWidth: "none",
          left: `${-(xPct / wPct) * 100}%`,
          top: `${-(yPct / hPct) * 100}%`,
          objectFit: "cover",
        }}
      />
      {/* Fallback shown when image file is missing */}
      <div
        className="absolute inset-0 flex items-center justify-center bg-brand-gray-mid"
        style={{ zIndex: -1 }}
      >
        <span className="font-body text-brand-dark/30 text-xs text-center px-3">{alt}</span>
      </div>
    </div>
  );
}
