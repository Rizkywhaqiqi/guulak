import type { Metadata } from "next";
import Image from "next/image";
import { gallery } from "@/data/site";

export const metadata: Metadata = { title: "Gallery" };
export default function GalleryPage() {
  return <section className="inner-page"><div className="container"><span className="eyebrow">LIFE AT GUULAK</span><h1>GOOD FOOD.<br/>GOOD MOMENTS<span>.</span></h1><div className="guulak-gallery-grid">{gallery.map((photo) => <div className="guulak-gallery-photo" key={photo.image}><Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 767px) 45vw, 22vw"/></div>)}</div></div></section>;
}
