"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { OrderButton } from "@/components/commerce/OrderProvider";
import { categories, foods, type Category } from "@/data/site";

export function MenuExplorer({ compact = false, initialCategory = "All" }: { compact?: boolean; initialCategory?: Category | "All" }) {
  const [category, setCategory] = useState<Category | "All">(initialCategory);
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => foods.filter((item) =>
    (category === "All" || item.category === category) &&
    (item.name + " " + item.descriptor).toLowerCase().includes(query.trim().toLowerCase())
  ), [category, query]);
  return (
    <div className="menu-explorer">
      <div className="menu-controls">
        <div className="filter-group" aria-label="Menu category">
          {([{ id: "All" as const, name: "All" }, ...categories]).map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={category === id} className={category === id ? "filter-button active" : "filter-button"} onClick={() => setCategory(id)}>{name}</button>
          ))}
        </div>
        <label className="menu-search"><Search size={18} aria-hidden /><span className="sr-only">Search menu</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find your cravings..." type="search" /></label>
      </div>
      <div className="menu-grid">
        {filtered.slice(0, compact ? 3 : undefined).map((item) => (
          <article className="menu-card" key={item.id}>
            <div className="menu-card-picture">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 900px) 48vw, 30vw" className="menu-card-image" />
            </div>
            <div className="menu-card-description"><div><span className="placeholder-label">{item.label}</span><h3>{item.name}</h3><p>{item.descriptor}</p></div></div>
            <OrderButton className="commerce-card-order" item={item.name}>Pesan Sekarang</OrderButton>
          </article>
        ))}
      </div>
      {!filtered.length && <p role="status" className="menu-empty">No matching items. Try another search.</p>}
      <p className="data-disclaimer">Foto dan pilihan di atas adalah pratinjau dari brand guideline GUULAK. Lihat katalog resmi untuk menu lengkap; harga dan ketersediaan mengikuti platform pemesanan.</p>
    </div>
  );
}
