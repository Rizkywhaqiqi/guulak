"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { brandImage } from "@/data/site";

const poses = [
  { name: "front", width: 473, height: 590 },
  { name: "happy", width: 308, height: 461 },
  { name: "back", width: 410, height: 615 },
] as const;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function MascotJourney() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mascot = root.current;
    if (!mascot) return;
    const hero = document.querySelector<HTMLElement>(".guulak-hero");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let lastScroll = window.scrollY;
    let lastInput = -Infinity;
    let direction = 1;
    let pace = 0;
    let cycle = 0;
    let lift = 0;
    let currentX = 0;
    let currentY = 0;
    let initialized = false;

    function animate(now: number) {
      frame = 0;
      if (!mascot || preference.matches) return;

      const dt = clamp(lastTime ? now - lastTime : 16, 8, 40);
      lastTime = now;
      const scroll = Math.max(0, window.scrollY);
      const delta = scroll - lastScroll;
      lastScroll = scroll;
      if (Math.abs(delta) > 0.5) {
        direction = delta > 0 ? 1 : -1;
        lastInput = now;
      }

      const pageHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = clamp(scroll / pageHeight, 0, 1);
      const heroEnd = hero ? hero.offsetTop + hero.offsetHeight : 650;
      const mobile = window.innerWidth <= 800;
      const visible = scroll > heroEnd - window.innerHeight * 0.37 && progress < 0.985;
      const moving = now - lastInput < 180;
      const targetPace = moving ? clamp(Math.abs(delta) / dt * 0.45 + 0.28, 0.3, 1) : 0;
      const smoothing = 1 - Math.exp(-dt / 95);
      pace += (targetPace - pace) * smoothing;
      if (moving || pace > 0.025) cycle += dt * (0.0017 + pace * 0.0022);

      const phase = cycle % 1;
      const leap = Math.sin(phase * Math.PI);
      const targetLift = moving ? leap * (mobile ? 13 : 26) * (0.45 + pace * 0.55) : 0;
      lift += (targetLift - lift) * (1 - Math.exp(-dt / 65));

      const width = mascot.offsetWidth;
      const height = mascot.offsetHeight;
      // Stay alongside the page, progressing vertically rather than teleporting across content.
      const edge = mobile ? 5 : 10;
      const wobble = moving ? Math.sin(cycle * Math.PI * 2) * (mobile ? 3 : 10) : 0;
      const targetX = clamp(window.innerWidth - width - edge + wobble, 0, window.innerWidth - width);
      const targetY = clamp(
        window.innerHeight * (mobile ? 0.78 + progress * 0.06 : 0.49 + progress * 0.37),
        88, Math.max(88, window.innerHeight - height - (mobile ? 100 : 12))
      );
      if (!initialized || !visible) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      } else {
        currentX += (targetX - currentX) * smoothing;
        currentY += (targetY - currentY) * smoothing;
      }

      const landed = moving && phase > 0.86;
      const squash = landed ? 1 + pace * 0.10 : 1 - (lift / 26) * 0.035;
      const stretch = landed ? 1 - pace * 0.12 : 1 + (lift / 26) * 0.055;
      mascot.style.transform = `translate3d(${currentX.toFixed(1)}px,${currentY.toFixed(1)}px,0)`;
      mascot.style.setProperty("--mascot-lift", `${-lift.toFixed(1)}px`);
      mascot.style.setProperty("--mascot-lean", `${(moving ? direction * (5 + Math.sin(phase * Math.PI * 2) * 5) : 0).toFixed(1)}deg`);
      mascot.style.setProperty("--mascot-sx", squash.toFixed(3));
      mascot.style.setProperty("--mascot-sy", stretch.toFixed(3));
      mascot.style.setProperty("--mascot-shadow", String(1 - Math.min(0.35, lift / 85)));
      mascot.style.opacity = visible ? "1" : "0";
      mascot.dataset.pose = moving ? (direction > 0 ? "2" : "0") : "1";
      mascot.dataset.direction = direction > 0 ? "down" : "up";
      mascot.dataset.state = moving ? "running" : "resting";

      if (visible && (moving || pace > 0.025 || lift > 0.15 || Math.abs(currentY - targetY) > 0.5 || Math.abs(currentX - targetX) > 0.5)) {
        frame = requestAnimationFrame(animate);
      } else {
        lastTime = 0;
      }
    }

    function schedule() {
      if (!preference.matches && !frame) frame = requestAnimationFrame(animate);
    }
    function onPreferenceChange() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      lastScroll = window.scrollY;
      if (preference.matches) mascot!.style.opacity = "0";
      else schedule();
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <div ref={root} className="guulak-traveler" data-pose="1" data-state="resting" aria-hidden="true">
      <span className="guulak-traveler-shadow" />
      <div className="guulak-traveler-body">
        {poses.map(({ name, width, height }) => (
          <Image key={name} src={brandImage(name)} alt="" width={width} height={height} sizes="130px" />
        ))}
      </div>
    </div>
  );
}
