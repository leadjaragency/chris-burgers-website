/**
 * Each entry describes a crop region inside one of the 5 Google Listing
 * screenshot files saved to public/images/g1.jpg … g5.jpg.
 *
 * Coordinates are percentages of the full screenshot image (0–100).
 * xPct/yPct = top-left corner of the desired photo inside the screenshot.
 * wPct/hPct = width/height of that photo as % of the screenshot.
 */

export interface PhotoCrop {
  src: string;
  alt: string;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

// ─── Key food photos ─────────────────────────────────────────────────────────

// g1.jpg — screenshot 1
export const breakfastBowl: PhotoCrop = {
  src: "/images/g1.jpg",
  alt: "Breakfast bowl with fried egg",
  xPct: 0, yPct: 57, wPct: 25, hPct: 43,
};

export const croissantBurgerG1: PhotoCrop = {
  src: "/images/g1.jpg",
  alt: "Croissant burger with onion rings and fries",
  xPct: 25, yPct: 0, wPct: 25, hPct: 50,
};

export const poutineG1: PhotoCrop = {
  src: "/images/g1.jpg",
  alt: "Poutine loaded with toppings",
  xPct: 50, yPct: 15, wPct: 25, hPct: 75,
};

export const cheesyPoutine: PhotoCrop = {
  src: "/images/g1.jpg",
  alt: "Cheesy breakfast poutine",
  xPct: 75, yPct: 55, wPct: 25, hPct: 45,
};

export const interiorG1: PhotoCrop = {
  src: "/images/g1.jpg",
  alt: "Restaurant dining room interior",
  xPct: 0, yPct: 20, wPct: 25, hPct: 37,
};

// g2.jpg — screenshot 2
export const cheeseburgerCombo: PhotoCrop = {
  src: "/images/g2.jpg",
  alt: "Cheeseburger with fries combo",
  xPct: 0, yPct: 0, wPct: 25, hPct: 25,
};

export const storefront: PhotoCrop = {
  src: "/images/g2.jpg",
  alt: "Chris Breakfast & Burgers storefront",
  xPct: 50, yPct: 0, wPct: 25, hPct: 55,
};

export const interiorG2: PhotoCrop = {
  src: "/images/g2.jpg",
  alt: "Restaurant interior with natural light",
  xPct: 25, yPct: 43, wPct: 25, hPct: 50,
};

export const bigBreakfastPlate: PhotoCrop = {
  src: "/images/g2.jpg",
  alt: "Full breakfast plate with eggs, bacon and sausage",
  xPct: 50, yPct: 55, wPct: 25, hPct: 45,
};

export const croissantHashbrown: PhotoCrop = {
  src: "/images/g2.jpg",
  alt: "Croissant with bacon and eggs",
  xPct: 25, yPct: 0, wPct: 25, hPct: 43,
};

// g3.jpg — screenshot 3
export const bigCroissantBurger: PhotoCrop = {
  src: "/images/g3.jpg",
  alt: "Signature croissant burger with onion rings",
  xPct: 25, yPct: 8, wPct: 25, hPct: 70,
};

export const tripleCheeseburger: PhotoCrop = {
  src: "/images/g3.jpg",
  alt: "Triple cheeseburger with melted cheese",
  xPct: 50, yPct: 0, wPct: 25, hPct: 45,
};

export const burgerFriesCombo: PhotoCrop = {
  src: "/images/g3.jpg",
  alt: "Burger and fries combo",
  xPct: 25, yPct: 75, wPct: 25, hPct: 25,
};

export const storefrontG3: PhotoCrop = {
  src: "/images/g3.jpg",
  alt: "Chris Breakfast & Burgers exterior sign",
  xPct: 0, yPct: 22, wPct: 25, hPct: 55,
};

// g4.jpg — screenshot 4
export const logoSignCard: PhotoCrop = {
  src: "/images/g4.jpg",
  alt: "Chris Breakfast & Burgers logo sign",
  xPct: 0, yPct: 73, wPct: 25, hPct: 27,
};

export const croissantFriesPlate: PhotoCrop = {
  src: "/images/g4.jpg",
  alt: "Croissant with fries on a tray",
  xPct: 0, yPct: 0, wPct: 25, hPct: 55,
};

export const kitchenStaff: PhotoCrop = {
  src: "/images/g4.jpg",
  alt: "Friendly kitchen team at Chris",
  xPct: 75, yPct: 57, wPct: 25, hPct: 43,
};

// g5.jpg — screenshot 5
export const xlBreakfastPlate: PhotoCrop = {
  src: "/images/g5.jpg",
  alt: "XL breakfast with eggs, bacon, sausage and hash browns",
  xPct: 50, yPct: 25, wPct: 25, hPct: 50,
};

export const croissantHashbrownPlate: PhotoCrop = {
  src: "/images/g5.jpg",
  alt: "Croissant with golden hash browns",
  xPct: 25, yPct: 0, wPct: 25, hPct: 75,
};
