import Image from "next/image";
import Link from "next/link";
import { brandImage } from "@/data/site";
import { commerceLinks } from "@/data/commerce";

export function Footer() {
  return (
    <footer className="guulak-footer" id="site-footer">
      <div className="container guulak-footer-grid">
        <div className="guulak-footer-brand">
          <Link href="/" aria-label="GUULAK Home">
            <Image src={brandImage("logo")} alt="GUULAK!" width={115} height={100} />
          </Link>
          <span>Rasa seru.<br />Momen bareng.</span>
        </div>
        <nav aria-label="Explore GUULAK">
          <strong>EXPLORE</strong>
          <Link href="/menu">Menu</Link>
          <a href={commerceLinks.menu} target="_blank" rel="noopener noreferrer">Katalog Menu</a>
          <Link href="/about">Our Story</Link>
          <Link href="/gallery">Gallery</Link>
        </nav>
        <nav aria-label="Visit and contact GUULAK">
          <strong>VISIT</strong>
          <Link href="/outlets">Outlets</Link>
          <Link href="/#reviews">Customer Reviews</Link>
          <Link href="/contact">Contact</Link>
          <a href={commerceLinks.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
        <p>© {new Date().getFullYear()} GUULAK · Korean Street Food</p>
      </div>
    </footer>
  );
}
