"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelectors = [
  ".guulak-menu-intro", ".guulak-category", ".guulak-heading",
  ".guulak-pick", ".guulak-campaign-layout", ".guulak-story-layout > div",
  ".guulak-review-intro", ".guulak-review-card", ".guulak-gallery-photo",
  ".guulak-home-outlet-card", ".guulak-outlet-card",
  ".commerce-menu-panel", ".menu-card", ".commerce-contact-grid > article",
  ".guulak-outlet-hero-layout > div",
].join(", ");

/** Progressive enhancement: nothing is hidden while JavaScript loads. */
export function MotionDirector() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.getElementById("main");
    if (!root || !("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const observed = new WeakSet<Element>();
    const revealed = new Set<HTMLElement>();
    const ambientNodes = new Set<HTMLElement>();
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target as HTMLElement;
        node.dataset.motionReveal = "visible";
        revealed.add(node);
        observer.unobserve(node);
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    const ambient = new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.motionPaused = entry.isIntersecting ? "false" : "true";
    }, { threshold: 0 });

    function register() {
      if (!root) return;
      root.querySelectorAll<HTMLElement>(revealSelectors).forEach(node => {
        if (observed.has(node)) return;
        observed.add(node);
        // Stagger siblings without delaying unrelated sections.
        const index = node.parentElement ? Array.from(node.parentElement.children).indexOf(node) : 0;
        node.style.setProperty("--motion-delay", `${Math.min(Math.max(index, 0), 3) * 85}ms`);
        if (node.getBoundingClientRect().bottom > 0) reveal.observe(node);
      });
      root.querySelectorAll<HTMLElement>(".guulak-hero, .marquee").forEach(node => {
        if (ambientNodes.has(node)) return;
        ambientNodes.add(node);
        ambient.observe(node);
      });
    }
    register();
    // The menu filter mounts and removes cards while keeping the route.
    const mutation = new MutationObserver(register);
    mutation.observe(root, { childList: true, subtree: true });

    const art = root.querySelector<HTMLElement>(".guulak-hero-art");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let x = 0;
    let y = 0;
    function follow(event: PointerEvent) {
      if (!art || !finePointer.matches || reduce.matches || event.pointerType === "touch") return;
      const bounds = art.getBoundingClientRect();
      x = Math.max(-1, Math.min(1, 2 * (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 1));
      y = Math.max(-1, Math.min(1, 2 * (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 1));
      if (!frame) frame = window.requestAnimationFrame(() => {
        frame = 0;
        art.style.setProperty("--hero-x", `${(x * 10).toFixed(2)}px`);
        art.style.setProperty("--hero-y", `${(y * 8).toFixed(2)}px`);
      });
    }
    function reset() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      art?.style.removeProperty("--hero-x");
      art?.style.removeProperty("--hero-y");
    }
    art?.addEventListener("pointermove", follow, { passive: true });
    art?.addEventListener("pointerleave", reset);
    reduce.addEventListener("change", reset);
    return () => {
      reveal.disconnect();
      ambient.disconnect();
      mutation.disconnect();
      revealed.forEach(node => {
        delete node.dataset.motionReveal;
        node.style.removeProperty("--motion-delay");
      });
      ambientNodes.forEach(node => { delete node.dataset.motionPaused; });
      art?.removeEventListener("pointermove", follow);
      art?.removeEventListener("pointerleave", reset);
      reduce.removeEventListener("change", reset);
      reset();
    };
  }, [pathname]);

  return <div className="guulak-scroll-progress" aria-hidden="true" />;
}
