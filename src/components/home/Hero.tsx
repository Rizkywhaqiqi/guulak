import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { OrderButton } from "@/components/commerce/OrderProvider";
import { brandImage } from "@/data/site";

export function Hero() {
  return (
    <section className="guulak-hero" aria-labelledby="hero-heading">
      <div className="container guulak-hero-layout">
        <div className="guulak-hero-copy">
          <p className="eyebrow guulak-hero-kicker"><span className="guulak-dot" aria-hidden="true"/> KOREAN STREET FOOD <span className="guulak-kicker-divider" aria-hidden="true"/> PONTIANAK</p>
          <h1 id="hero-heading" aria-label="Rasa seru. Momen bareng!">
            <span className="motion-hero-line">RASA SERU.</span>
            <span className="motion-hero-line"><em>MOMEN</em></span>
            <span className="motion-hero-line">BARENG<span className="guulak-hero-mark">!</span></span>
          </h1>
          <p className="guulak-lead">Rasa Korea, suasana seru, dan selalu ada alasan untuk makan bareng.</p>
          <div className="guulak-hero-actions">
            <OrderButton className="button button-dark">Order Now</OrderButton>
            <Link className="button button-outline" href="/menu">Explore Menu</Link>
          </div>
          <Link className="guulak-scroll-link" href="#menu"><ArrowDown size={15} aria-hidden /> Scroll to explore</Link>
        </div>
        <div className="guulak-hero-art">
          <span className="guulak-hero-type" aria-hidden="true" lang="ko">맛있는<br/>순간</span>
          <div className="guulak-hero-photo">
            <Image src={brandImage("hero")} alt="Hidangan GUULAK dengan saus Korea" fill priority sizes="(max-width: 767px) 74vw, 38vw" />
          </div>
          <div className="guulak-hero-label"><span>GOOD FOOD.</span><strong>GOOD MOOD.</strong></div>
          <span className="guulak-mascot-anchor guulak-mascot-anchor--hero" data-mascot-stop="hero" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
