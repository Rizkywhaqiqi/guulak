import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { OrderButton } from "@/components/commerce/OrderProvider";
import { commerceLinks } from "@/data/commerce";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { MascotJourney } from "@/components/home/MascotJourney";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { brandImage, categories, foods, gallery, outlets, outletDirectionsUrl } from "@/data/site";

export default function HomePage() {
  return (
    <div className="guulak-home">
      <Hero />
      <Marquee />
      <section className="guulak-section guulak-menu-section" id="menu">
        <div className="container guulak-menu-layout">
          <div className="guulak-menu-intro"><p className="eyebrow">EXPLORE OUR MENU</p><h2>WHAT ARE<br/>YOU <em>CRAVING?</em></h2><div className="guulak-menu-end"><p className="guulak-body">Dari rice bowl sampai camilan Korea. Pilih rasa yang pas buat kamu.</p><span className="guulak-mascot-anchor guulak-mascot-anchor--menu" data-mascot-stop="menu" aria-hidden="true" /></div><Link href="/menu" className="text-link">See all menu <ArrowUpRight size={19} aria-hidden /></Link></div>
          <div className="guulak-category-grid">
            {categories.map((category) => <Link className="guulak-category" href={`/menu?category=${category.id}`} key={category.id}><div className="guulak-category-photo"><Image src={category.image} alt={category.alt} fill sizes="(max-width: 767px) 45vw, 22vw"/></div><div><strong>{category.name}</strong></div></Link>)}
          </div>
        </div>
      </section>
      <section className="guulak-section guulak-picks" id="favorites">
        <div className="container">
          <div className="guulak-heading"><div><p className="eyebrow">GUULAK MENU PICKS</p><h2>YOUR NEXT <em>FAVORITE.</em></h2></div><Link href="/menu" className="button button-outline">View Menu <ArrowUpRight size={20} aria-hidden /></Link></div>
          <div className="guulak-pick-grid">
            {foods.map((food, index) => <Link className={`guulak-pick ${index === 0 ? "guulak-pick-feature" : ""}`} href={`/menu?category=${food.category}`} key={food.id}><div className="guulak-pick-photo"><Image src={food.image} alt={food.alt} fill sizes="(max-width: 767px) 85vw, 35vw"/></div><div className="guulak-pick-copy"><div><h3>{food.name}</h3><p>{food.descriptor}</p></div></div></Link>)}
          </div>
        </div>
      </section>
      <section className="guulak-campaign" id="whats-on">
        <div className="container">
          <div className="guulak-campaign-layout"><div className="guulak-campaign-copy"><p className="eyebrow">WHAT&apos;S ON</p><h2>MORE BITES.<br/> <em>MORE FUN.</em></h2><p className="guulak-body">Rasa seru, di mana pun kamu menikmatinya.</p><OrderButton className="button button-dark">Order Now</OrderButton></div><div className="guulak-campaign-art"><Image src={brandImage("takeaway")} alt="Kemasan takeaway GUULAK" fill sizes="(max-width: 767px) 85vw, 40vw"/></div><span className="guulak-mascot-anchor guulak-mascot-anchor--campaign" data-mascot-stop="campaign" aria-hidden="true" /></div>
        </div>
      </section>
      <section className="guulak-section guulak-story" id="story"><div className="container guulak-story-layout"><div className="guulak-story-photo"><Image src={brandImage("dining")} alt="Menikmati hidangan GUULAK bersama teman" fill sizes="(max-width: 767px) 90vw, 45vw"/><span className="guulak-photo-note" lang="ko">함께 먹어요</span><span className="guulak-mascot-anchor guulak-mascot-anchor--story" data-mascot-stop="story" aria-hidden="true" /></div><div><p className="eyebrow">OUR STORY</p><h2>GOOD FOOD.<br/><em>GOOD MOOD.</em></h2><p className="guulak-body">GUULAK membawa keseruan Korean street food ke meja kamu. Buat makan sendiri, nongkrong, atau berbagi bareng teman.</p><Link className="button button-outline" href="/about">Meet Guulak <ArrowUpRight size={20} aria-hidden /></Link></div></div></section>
      <CustomerReviews />
      <section className="guulak-section guulak-social"><div className="container"><div className="guulak-heading"><div><p className="eyebrow">LIFE AT GUULAK</p><h2>GOOD <em>MOMENTS.</em></h2></div><Link href="/gallery" className="text-link">Explore Gallery <ArrowUpRight size={20} aria-hidden /></Link></div><div className="guulak-gallery-grid">{gallery.map((photo) => <div className="guulak-gallery-photo" key={photo.image}><Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 767px) 45vw, 22vw"/></div>)}</div></div></section>
      <section className="guulak-section guulak-outlet" id="outlets"><div className="container guulak-story-layout"><div><p className="eyebrow">FIND US</p><h2>SEE YOU<br/>AT <em>GUULAK!</em></h2><p className="guulak-body">Temukan {outlets.length} lokasi GUULAK di Pontianak dan Kubu Raya.</p><Link href="/outlets" className="button button-dark">Explore Outlets <MapPin size={20} aria-hidden /></Link></div><div className="guulak-outlet-photo"><Image src={brandImage("outlet")} alt="Outlet GUULAK" fill sizes="(max-width: 767px) 90vw, 45vw"/><span className="guulak-mascot-anchor guulak-mascot-anchor--outlet" data-mascot-stop="outlet" aria-hidden="true" /></div></div><div className="container guulak-home-outlets"><div className="guulak-home-outlet-grid">{outlets.map(outlet => <article key={outlet.id} className="guulak-home-outlet-card"><h3>{outlet.name}</h3><p>{outlet.address}</p><a href={outletDirectionsUrl(outlet)} target="_blank" rel="noreferrer" aria-label={`${outlet.placeId ? "Petunjuk arah ke" : "Cari lokasi"} ${outlet.name}`}>{outlet.placeId ? "Petunjuk Arah" : "Cari Lokasi"}</a></article>)}</div></div></section>
      <footer className="guulak-footer"><div className="container guulak-footer-grid"><div className="guulak-footer-brand"><Link href="/" aria-label="GUULAK Home"><Image src={brandImage("logo")} alt="GUULAK!" width={115} height={100}/></Link><span>Rasa seru.<br/>Momen bareng.</span></div><div><strong>EXPLORE</strong><Link href="/menu">Menu</Link><a href={commerceLinks.menu} target="_blank" rel="noopener noreferrer">Katalog Menu</a><Link href="/about">Our Story</Link><Link href="/gallery">Gallery</Link></div><div><strong>VISIT</strong><Link href="/outlets">Outlets</Link><Link href="#reviews">Customer Reviews</Link><Link href="/contact">Contact</Link><a href={commerceLinks.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></div><p>© {new Date().getFullYear()} GUULAK · Korean Street Food</p></div></footer>
      <MascotJourney />
    </div>
  );
}
