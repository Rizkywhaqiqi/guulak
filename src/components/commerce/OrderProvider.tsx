"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { commerceLinks, orderPlatforms } from "@/data/commerce";

const OrderContext = createContext<(item?: string) => void>(() => {});

export function OrderButton({ children = "Order Now", className = "", item }: {
  children?: ReactNode; className?: string; item?: string;
}) {
  const openOrder = useContext(OrderContext);
  return <button type="button" className={className} aria-haspopup="dialog" onClick={() => openOrder(item)}>{children}</button>;
}

function MobileNav() {
  const pathname = usePathname();
  return <nav className="commerce-mobile-nav" aria-label="Navigasi utama">
    {([{ href: "/", name: "Home" }, { href: "/menu", name: "Menu" }, { href: "/outlets", name: "Outlets" }]).map(({ href, name }) => (
      <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{name}</Link>
    ))}
    <OrderButton className="commerce-mobile-order">Order Now</OrderButton>
  </nav>;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<string>();
  function openOrder(item?: string) {
    const element = dialog.current;
    if (!element || element.open) return;
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelected(item);
    element.showModal();
    document.documentElement.classList.add("commerce-dialog-open");
  }
  function onClose() {
    document.documentElement.classList.remove("commerce-dialog-open");
    trigger.current?.focus();
    trigger.current = null;
  }
  return <OrderContext.Provider value={openOrder}>
    {children}
    <MobileNav />
    <dialog ref={dialog} className="commerce-dialog" aria-labelledby="order-title" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="commerce-dialog-inner">
        <div className="commerce-dialog-heading">
          <div><p className="commerce-eyebrow">GUULAK DELIVERY</p><h2 id="order-title">LET&apos;S ORDER!</h2></div>
          <button type="button" className="commerce-close" onClick={() => dialog.current?.close()}>Tutup</button>
        </div>
        <p className="commerce-dialog-copy">{selected ? <>Tertarik dengan <strong>{selected}</strong>? Pilih platform, lalu cari menu tersebut di sana.</> : "Pilih platform favoritmu untuk melanjutkan pemesanan."}</p>
        <div className="commerce-platforms">
          {orderPlatforms.map((platform, index) => <a key={platform.name} className={index === 0 ? "commerce-platform commerce-platform-primary" : "commerce-platform"} href={platform.href} target="_blank" rel="noopener noreferrer">
            <span><strong>{platform.name}</strong><small>{platform.description}</small></span><span className="commerce-platform-action">Pesan</span>
          </a>)}
        </div>
        <p className="commerce-note">Harga, pilihan outlet, dan ketersediaan menu mengikuti platform pemesanan.</p>
        <div className="commerce-support"><span>Butuh bantuan?</span><a href={commerceLinks.whatsapp} target="_blank" rel="noopener noreferrer">Hubungi via WhatsApp</a></div>
      </div>
    </dialog>
  </OrderContext.Provider>;
}
