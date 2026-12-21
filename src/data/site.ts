export const brandImage = (name: string) => `/guulak/${name}.webp`;

export const categories = [
  { id: "rice", name: "Rice & Bibimbap", image: brandImage("rice"), alt: "Bibimbap GUULAK dengan ayam dan telur" },
  { id: "street", name: "Korean Street Food", image: brandImage("dining"), alt: "Aneka hidangan Korea GUULAK" },
  { id: "chicken", name: "Korean Chicken", image: brandImage("creamy"), alt: "Ayam saus creamy GUULAK" },
] as const;

export type Category = typeof categories[number]["id"];
export type FoodItem = {
  id: string;
  name: string;
  descriptor: string;
  category: Category;
  image: string;
  alt: string;
  label: string;
};

// Photography is from the GUULAK brand guidelines. Confirm the current menu and prices before publishing.
export const foods: FoodItem[] = [
  { id: "crispy-bibimbap", name: "Crispy Chicken Bibimbap", descriptor: "Nasi, ayam crispy, telur dan topping.", category: "rice", image: brandImage("rice"), alt: "Bibimbap dengan ayam dan telur", label: "Rice & Bibimbap" },
  { id: "street-food", name: "Korean Street Food", descriptor: "Aneka hidangan untuk dinikmati bareng.", category: "street", image: brandImage("dining"), alt: "Hidangan Korea GUULAK di meja makan", label: "Pilihan kategori" },
  { id: "korean-chicken", name: "Korean Chicken", descriptor: "Ayam dengan cita rasa Korea.", category: "chicken", image: brandImage("creamy"), alt: "Ayam dengan saus creamy", label: "Pilihan kategori" },
];

export type CustomerReview = { id: string; name: string; quote: string; rating?: number };
// Only add reviews with verified source and permission to publish.
export const customerReviews: CustomerReview[] = [];

export const gallery = [
  { image: brandImage("hero"), alt: "Close-up hidangan GUULAK" },
  { image: brandImage("dining"), alt: "Makan bersama di GUULAK" },
  { image: brandImage("takeaway"), alt: "Kemasan takeaway GUULAK" },
  { image: brandImage("rice"), alt: "Bibimbap GUULAK" },
];

// Public Google Maps listings checked on 21 December 2026.
// Exact opening hours can change; use the linked listing for the latest information.
export type Outlet = {
  id: string;
  name: string;
  mapsName: string;
  area: "Pontianak" | "Kubu Raya";
  address: string;
  placeId: string;
};

export const outlets: Outlet[] = [
  { id: "merdeka", name: "GUULAK Merdeka", mapsName: "Guulak Merdeka", area: "Pontianak", address: "Jl. HOS Cokroaminoto, Tengah, Pontianak Kota, Kalimantan Barat 78116", placeId: "ChIJvbP4ErNZHS4RJW15Thw90Kg" },
  { id: "setia-budi", name: "GUULAK Setia Budi", mapsName: "Guulak! - Setia Budi", area: "Pontianak", address: "Jl. Setia Budi, Benua Melayu Darat, Pontianak Selatan, Kalimantan Barat 78243", placeId: "ChIJm7tCR7BZHS4Rm1KpNDGpFfU" },
  { id: "gusti-hamzah", name: "GUULAK Gusti Hamzah", mapsName: "Guulak!", area: "Pontianak", address: "Jl. Gusti Hamzah No. 178, Sungai Jawi, Pontianak Kota, Kalimantan Barat 78244", placeId: "ChIJ66Pa1W5ZHS4R0i3IfL5TaDU" },
  { id: "ayani-mega-mall", name: "GUULAK Ayani Megamall", mapsName: "Guulak! Ayani Mega Mall", area: "Pontianak", address: "Ayani Megamall, lantai dasar, Jl. Jenderal Ahmad Yani, Parit Tokaya, Pontianak Selatan, Kalimantan Barat 78113", placeId: "ChIJeyJEBABZHS4RbcKl2_rwNDM" },
  { id: "gaia-mall", name: "GUULAK GAIA Mall", mapsName: "Guulak! Gaia Mall", area: "Kubu Raya", address: "GAIA Bumi Raya City, Sungai Raya, Kabupaten Kubu Raya, Kalimantan Barat", placeId: "ChIJYcjLPQBbHS4Rk-a0igU9Jg8" },
  { id: "citra-garden", name: "Jojo x GUULAK Citra Garden", mapsName: "Jojo x Guulak", area: "Kubu Raya", address: "Ruko Citra Garden Aneka, Jl. Ahmad Yani II, Arang Limbung, Sungai Raya, Kabupaten Kubu Raya, Kalimantan Barat 78391", placeId: "ChIJ-_4KHwBRHS4RRv0s8iBueCY" },
];

export function outletMapsUrl(outlet: Outlet) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.mapsName + ", " + outlet.address + ", Indonesia")}&query_place_id=${encodeURIComponent(outlet.placeId)}`;
}

export function outletDirectionsUrl(outlet: Outlet) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(outlet.mapsName + ", " + outlet.address + ", Indonesia")}&destination_place_id=${encodeURIComponent(outlet.placeId)}`;
}

export const allOutletsMapsUrl = "https://www.google.com/maps/search/guulak/@-0.0523728,109.3054617,12.27z";
