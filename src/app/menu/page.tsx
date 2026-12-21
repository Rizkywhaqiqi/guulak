import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { categories, type Category } from "@/data/site";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
export const metadata: Metadata = { title: "Explore Menu" };
export default async function MenuPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initialCategory = categories.some((item) => item.id === category) ? category as Category : "All";
  return <div className="inner-page"><div className="container"><Link href="/" className="back-link"><ArrowLeft size={18}/> Back to home</Link><span className="eyebrow">THE FOOD EXPLORER</span><h1>THE MENU<span>!</span></h1><p>Cari pilihan rasa Korea favoritmu.</p><MenuExplorer key={initialCategory} initialCategory={initialCategory} /></div></div>;
}
