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
