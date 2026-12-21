import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { MascotJourney } from "@/components/home/MascotJourney";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { brandImage, categories, foods, gallery } from "@/data/site";

export default function HomePage() {
  return (
    <div className="guulak-home">
      <Hero />
      <Marquee />
      <section className="guulak-section" id="menu">
        <div className="container">
          <div className="guulak-heading"><div><p className="eyebrow">EXPLORE OUR MENU</p><h2>WHAT ARE YOU<br/>CRAVING?</h2></div><p className="guulak-body">Dari rice bowl sampai camilan Korea, temukan pilihan yang pas buat kamu.</p></div>
          <div className="guulak-category-grid">
            {categories.map((category) => <Link className="guulak-category" href={`/menu?category=${category.id}`} key={category.id}><div className="guulak-category-photo"><Image src={category.image} alt={category.alt} fill sizes="(max-width: 767px) 30vw, 29vw"/></div><div><strong>{category.name}</strong><ArrowUpRight size={23} aria-hidden /></div></Link>)}
          </div>
        </div>
      </section>
      <section className="guulak-section guulak-picks" id="favorites">
        <div className="container">
          <div className="guulak-heading"><div><p className="eyebrow">GUULAK MENU PICKS</p><h2>YOUR NEXT<br/>FAVORITE.</h2></div><Link href="/menu" className="button button-dark">View Menu <ArrowUpRight size={20} aria-hidden /></Link></div>
          <div className="guulak-pick-grid">
            {foods.map((food) => <article className="guulak-pick" key={food.id}><div className="guulak-pick-photo"><Image src={food.image} alt={food.alt} fill sizes="(max-width: 767px) 40vw, 29vw"/></div><div className="guulak-pick-copy"><h3>{food.name}</h3><p>{food.descriptor}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="guulak-campaign" id="whats-on">
        <div className="container guulak-campaign-layout"><div><p className="eyebrow">WHAT&apos;S ON</p><h2>MORE BITES.<br/>MORE FUN.</h2><p className="guulak-body">Waktunya eksplor rasa Korea bareng GUULAK.</p><Link className="button button-dark" href="/menu">Explore Menu <ArrowUpRight size={20} aria-hidden /></Link></div><div className="guulak-campaign-art"><Image src={brandImage("takeaway")} alt="Kemasan takeaway GUULAK" fill sizes="(max-width: 767px) 85vw, 40vw"/></div><Image className="guulak-campaign-mascot" src={brandImage("happy")} alt="" width={250} height={250}/></div>
      </section>
      <section className="guulak-section" id="story"><div className="container guulak-story-layout"><div className="guulak-story-photo"><Image src={brandImage("dining")} alt="Menikmati hidangan GUULAK bersama teman" fill sizes="(max-width: 767px) 90vw, 45vw"/></div><div><p className="eyebrow">OUR STORY</p><h2>GOOD FOOD.<br/>GOOD MOOD.</h2><p className="guulak-body">GUULAK membawa keseruan Korean street food ke meja kamu. Buat makan sendiri, nongkrong, atau berbagi bareng teman.</p><Link className="button button-dark" href="/about">Meet Guulak <ArrowUpRight size={20} aria-hidden /></Link></div></div></section>
      <CustomerReviews />
      <section className="guulak-section"><div className="container"><div className="guulak-heading"><div><p className="eyebrow">LIFE AT GUULAK</p><h2>GOOD MOMENTS.</h2></div><Link href="/gallery" className="text-link">Explore Gallery <ArrowUpRight size={20} aria-hidden /></Link></div><div className="guulak-gallery-grid">{gallery.map((photo) => <div className="guulak-gallery-photo" key={photo.image}><Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 767px) 45vw, 22vw"/></div>)}</div></div></section>
      <section className="guulak-section guulak-outlet" id="outlets"><div className="container guulak-story-layout"><div><p className="eyebrow">FIND US</p><h2>SEE YOU<br/>AT GUULAK!</h2><p className="guulak-body">Temukan GUULAK di Pontianak.</p><Link href="/outlets" className="button button-dark">Explore Outlets <MapPin size={20} aria-hidden /></Link></div><div className="guulak-outlet-photo"><Image src={brandImage("outlet")} alt="Outlet GUULAK" fill sizes="(max-width: 767px) 90vw, 45vw"/></div></div></section>
      <footer className="guulak-footer"><div className="container guulak-footer-grid"><Link href="/" aria-label="GUULAK Home"><Image src={brandImage("logo")} alt="GUULAK!" width={115} height={100}/></Link><div><strong>EXPLORE</strong><Link href="/menu">Menu</Link><Link href="/about">Our Story</Link><Link href="/gallery">Gallery</Link></div><div><strong>VISIT</strong><Link href="/outlets">Outlets</Link><Link href="#reviews">Customer Reviews</Link><Link href="/contact">Contact</Link></div><p>© {new Date().getFullYear()} GUULAK · Korean Street Food</p></div></footer>
      <MascotJourney />
    </div>
  );
}
