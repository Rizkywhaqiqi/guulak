import type { Metadata } from "next";
import { commerceLinks } from "@/data/commerce";
import { OrderButton } from "@/components/commerce/OrderProvider";

export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <section className="inner-page"><div className="container"><span className="eyebrow">SAY HELLO</span><h1>LET&apos;S<br />CONNECT<span>!</span></h1><p>Ada pertanyaan tentang menu, outlet, atau pemesanan? Hubungi GUULAK melalui kanal resmi kami.</p><div className="commerce-contact-grid">
    <article><h2>WhatsApp</h2><p>0811-4600-2122</p><a className="button button-dark" href={commerceLinks.whatsapp} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a></article>
    <article><h2>Official Links</h2><p>Temukan semua kanal resmi @guulakid.</p><a className="button button-outline" href={commerceLinks.linktree} target="_blank" rel="noopener noreferrer">Buka Linktree</a></article>
    <article><h2>Order Online</h2><p>Pilih platform pemesanan favoritmu.</p><OrderButton className="button button-dark">Order Now</OrderButton></article>
  </div></div></section>;
}
