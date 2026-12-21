import Image from "next/image";
import { brandImage, customerReviews } from "@/data/site";

export function CustomerReviews() {
  return (
    <section id="reviews" className="guulak-section guulak-reviews" aria-labelledby="reviews-heading">
      <div className="container guulak-review-layout">
        <div className="guulak-review-intro">
          <p className="eyebrow">CUSTOMER REVIEWS</p>
          <h2 id="reviews-heading">WHAT THEY<br/><em>SAY ABOUT US.</em></h2>
          <p className="guulak-body">Cerita dan pengalaman pelanggan GUULAK.</p>
          <Image className="guulak-review-mascot" src={brandImage("happy")} alt="" width={200} height={200} />
        </div>
        <div className="guulak-review-list">
          {customerReviews.length ? customerReviews.map((review) => (
            <figure className="guulak-review-card" key={review.id}>
              <span className="guulak-quote" aria-hidden="true">“</span>
              <blockquote>{review.quote}</blockquote>
              <figcaption>{review.name}{review.rating !== undefined && <span> · {review.rating}/5</span>}</figcaption>
            </figure>
          )) : (
            <div className="guulak-review-card">
              <span className="guulak-quote" aria-hidden="true">“</span>
              <p>Belum ada ulasan pelanggan yang ditampilkan.</p>
              <span className="guulak-review-caption">Customer Reviews</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
