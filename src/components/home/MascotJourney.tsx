"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { brandImage } from "@/data/site";

const poses = [
  { name: "front", width: 473, height: 590 },
  { name: "happy", width: 308, height: 461 },
  { name: "back", width: 410, height: 615 },
] as const;
const BASE = 120;
const RATIO = 1.24;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
type Stop = { x: number; y: number; size: number; id: string; visible: boolean };

export function MascotJourney() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mascot = root.current;
    const home = mascot?.closest<HTMLElement>(".guulak-home");
    if (!mascot || !home) return;
    const stops = Array.from(home.querySelectorAll<HTMLElement>("[data-mascot-stop]"));
    const hero = stops.find(node => node.dataset.mascotStop === "hero");
    const header = document.querySelector<HTMLElement>(".site-header");
    const mobileNav = document.querySelector<HTMLElement>(".commerce-mobile-nav");
    const container = home.querySelector<HTMLElement>(".guulak-hero-layout");
    const footer = home.querySelector<HTMLElement>(".guulak-footer");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let lastScroll = window.scrollY;
    let lastInput = -Infinity;
    let direction = 1;
    let pace = 0;
    let cycle = 0;
    let lift = 0;
    let current: Stop | null = null;

    function getTarget(): Stop {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const mobile = vw <= 800;
      const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0) + 9;
      const navTop = mobileNav?.getBoundingClientRect().top ?? vh;
      const bottom = Math.min(vh, mobile && navTop > 0 ? navTop : vh) - 12;
      const usable = Math.max(0, bottom - top);
      const center = top + usable * .53;
      let chosen: Stop | null = null;
      let score = Infinity;
      // Each anchor is a real, reserved position in a section, not an extra image.
      for (const anchor of stops) {
        const rect = anchor.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        const visibleTop = Math.max(rect.top, top);
        const visibleBottom = Math.min(rect.bottom, bottom);
        const available = visibleBottom - visibleTop;
        const size = Math.min(rect.width, available / RATIO);
        if (size < Math.min(rect.width * .66, mobile ? 64 : 82)) continue;
        const distance = Math.abs((visibleTop + visibleBottom) / 2 - center);
        if (distance >= score) continue;
        score = distance;
        chosen = {
          x: clamp(rect.left + (rect.width - size) / 2, 4, Math.max(4, vw - size - 4)),
          y: clamp(visibleBottom - size * RATIO, top, Math.max(top, bottom - size * RATIO)),
          size, id: anchor.dataset.mascotStop ?? "dock", visible: true,
        };
      }
      if (chosen) return chosen;
      // Travel in the actual desktop margin. On narrow screens, wait for the next safe stop.
      const bounds = container?.getBoundingClientRect();
      const padding = container ? parseFloat(getComputedStyle(container).paddingRight) || 0 : 0;
      const gutter = bounds ? vw - bounds.right + padding : 0;
      const size = Math.min(100, Math.max(0, gutter - 16), usable / RATIO);
      const footerVisible = (footer?.getBoundingClientRect().top ?? Infinity) < bottom * .55;
      const visible = !mobile && size >= 52 && !footerVisible;
      const targetSize = Math.max(52, size);
      return {
        x: vw - targetSize - 7, y: Math.max(top, bottom - targetSize * RATIO - 12),
        size: targetSize, id: "rail", visible,
      };
    }

    function paint(x: number, y: number, size: number) {
      mascot!.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(size / BASE).toFixed(4)})`;
    }

    function staticHero() {
      if (!hero || !mascot || !home) return;
      const anchor = hero.getBoundingClientRect();
      const bounds = home.getBoundingClientRect();
      mascot.dataset.mode = "static";
      mascot.dataset.pose = "0";
      mascot.dataset.state = "static";
      mascot.style.opacity = "1";
      mascot.style.setProperty("--mascot-lift", "0px");
      mascot.style.setProperty("--mascot-lean", "0deg");
      mascot.style.setProperty("--mascot-sx", "1");
      mascot.style.setProperty("--mascot-sy", "1");
      paint(anchor.left - bounds.left, anchor.top - bounds.top, anchor.width);
    }

    function animate(now: number) {
      frame = 0;
      if (!mascot || preference.matches) return;
      mascot.dataset.mode = "journey";
      const dt = clamp(lastTime ? now - lastTime : 16, 8, 40);
      lastTime = now;
      const scroll = Math.max(0, window.scrollY);
      const delta = scroll - lastScroll;
      lastScroll = scroll;
      if (Math.abs(delta) > .5) {
        direction = delta > 0 ? 1 : -1;
        lastInput = now;
      }
      const target = getTarget();
      const moving = now - lastInput < 160;
      const smoothing = 1 - Math.exp(-dt / 105);
      const targetPace = moving ? clamp(Math.abs(delta) / dt * .4 + .25, .25, 1) : 0;
      pace += (targetPace - pace) * smoothing;
      if (moving || pace > .025) cycle += dt * (.002 + pace * .0022);

      const entering = !current?.visible && target.visible;
      if (!current || entering) {
        current = { ...target };
      } else if (!target.visible) {
        current.visible = false;
      } else {
        current.x += (target.x - current.x) * smoothing;
        current.y += (target.y - current.y) * smoothing;
        current.size += (target.size - current.size) * smoothing;
        current.id = target.id;
        current.visible = target.visible;
      }
      // Keep the character attached to its hero artwork rather than lagging across text.
      if (target.id === "hero") current = { ...target };
      const phase = cycle % 1;
      const leap = Math.sin(phase * Math.PI);
      const traveling = moving && target.id !== "hero";
      const targetLift = traveling ? leap * 18 * (.45 + pace * .55) : 0;
      lift += (targetLift - lift) * (1 - Math.exp(-dt / 65));

      paint(current.x, current.y, current.size);
      mascot.style.opacity = target.visible ? "1" : "0";
      mascot.style.setProperty("--mascot-lift", `${-lift.toFixed(1)}px`);
      mascot.style.setProperty("--mascot-lean", `${(traveling ? direction * (5 + Math.sin(phase * Math.PI * 2) * 5) : 0).toFixed(1)}deg`);
      mascot.style.setProperty("--mascot-sx", (traveling && phase > .86 ? 1.08 : 1).toFixed(3));
      mascot.style.setProperty("--mascot-sy", (traveling && phase > .86 ? .92 : 1).toFixed(3));
      mascot.style.setProperty("--mascot-shadow", String(1 - Math.min(.35, lift / 85)));
      mascot.dataset.pose = traveling ? (direction > 0 ? "2" : "0") : target.id === "hero" ? "0" : "1";
      mascot.dataset.state = !target.visible ? "hidden" : traveling ? "running" : "resting";
      mascot.dataset.stop = target.id;

      const settling = Math.abs(current.x - target.x) > .5 || Math.abs(current.y - target.y) > .5 || Math.abs(current.size - target.size) > .5;
      if (target.visible && (moving || pace > .025 || lift > .15 || settling)) frame = requestAnimationFrame(animate);
      else lastTime = 0;
    }

    function schedule() {
      if (preference.matches) return;
      if (!frame) frame = requestAnimationFrame(animate);
    }
    function resize() {
      if (preference.matches) staticHero();
      else schedule();
    }
    function onPreferenceChange() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      current = null;
      lastScroll = window.scrollY;
      if (preference.matches) staticHero();
      else schedule();
    }

    onPreferenceChange();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    home.addEventListener("animationend", schedule);
    preference.addEventListener("change", onPreferenceChange);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(home);
    if (hero) observer?.observe(hero);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      home.removeEventListener("animationend", schedule);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <div ref={root} className="guulak-traveler" data-pose="0" data-state="hidden" aria-hidden="true">
      <span className="guulak-traveler-shadow" />
      <div className="guulak-traveler-body">
        {poses.map(({ name, width, height }) => (
          <Image key={name} src={brandImage(name)} alt="" width={width} height={height} sizes="(max-width: 800px) 180px, 340px" priority={name === "front"} />
        ))}
      </div>
    </div>
  );
}
