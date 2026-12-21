import type { Metadata } from "next";
import Image from "next/image";
import { allOutletsMapsUrl, brandImage, outlets, outletMapsUrl, outletDirectionsUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Outlets",
  description: "Temukan lokasi GUULAK di Pontianak dan Kubu Raya, alamat outlet dan petunjuk arah Google Maps.",
};

export default function OutletsPage() {
  return (
    <div className="guulak-home guulak-outlets-page">
      <section className="guulak-outlet-hero">
        <div className="container guulak-outlet-hero-layout">
          <div>
            <p className="eyebrow">FIND YOUR GUULAK</p>
            <h1>SEE YOU AT<br/>GUULAK!</h1>
            <p className="guulak-body">Temukan {outlets.length} lokasi GUULAK di Pontianak dan Kubu Raya. Pilih outlet dan cek petunjuk arah sebelum berkunjung.</p>
            <a href={allOutletsMapsUrl} target="_blank" rel="noreferrer" className="button button-dark">Lihat semua di Google Maps</a>
          </div>
          <div className="guulak-outlet-photo">
            <Image src={brandImage("outlet")} alt="Suasana salah satu outlet GUULAK" fill priority sizes="(max-width: 800px) 90vw, 46vw" />
          </div>
        </div>
      </section>
      <section className="guulak-section guulak-outlet-directory" aria-label="Daftar outlet GUULAK">
        <div className="container">
          {(["Pontianak", "Kubu Raya"] as const).map(area => (
            <div className="guulak-outlet-group" key={area}>
              <h2>{area}</h2>
              <div className="guulak-outlet-grid">
                {outlets.filter(outlet => outlet.area === area).map(outlet => (
                  <article className="guulak-outlet-card" key={outlet.id} id={outlet.id}>
                    <h3>{outlet.name}</h3>
                    <p>{outlet.address}</p>
                    <div className="guulak-outlet-actions">
                      <a className="button button-dark" href={outletDirectionsUrl(outlet)} target="_blank" rel="noreferrer" aria-label={`${outlet.placeId ? "Petunjuk arah ke" : "Cari lokasi"} ${outlet.name}`}>{outlet.placeId ? "Petunjuk Arah" : "Cari Lokasi"}</a>
                      <a className="guulak-outlet-map-link" href={outletMapsUrl(outlet)} target="_blank" rel="noreferrer" aria-label={`Lihat ${outlet.name} di Google Maps`}>Google Maps</a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p className="guulak-outlet-note">Nama outlet dan lantai mengikuti informasi resmi GUULAK. Cek Google Maps untuk alamat dan jam operasional terbaru. Lokasi persis Pancasila masih perlu dikonfirmasi.</p>
        </div>
      </section>
    </div>
  );
}
