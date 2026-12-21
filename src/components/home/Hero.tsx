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
          <div className="guulak-hero-mascot" role="img" aria-label="Maskot GUULAK">
            <span className="guulak-hero-mascot-shadow" aria-hidden="true" />
            <div className="guulak-hero-mascot-body" aria-hidden="true">
              <Image className="guulak-mascot-front" src={brandImage("front")} alt="" width={473} height={590} sizes="(max-width: 800px) 45vw, 28vw" priority />
              <Image className="guulak-mascot-happy" src={brandImage("happy")} alt="" width={308} height={461} sizes="(max-width: 800px) 45vw, 28vw" priority />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
