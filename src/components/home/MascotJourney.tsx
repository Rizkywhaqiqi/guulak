"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { brandImage } from "@/data/site";

const poses = ["front", "happy", "back"] as const;

export function MascotJourney() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mascot = root.current;
    if (!mascot) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastPose = -1;
    function update() {
      frame = 0;
      if (!mascot) return;
      if (motion.matches) { mascot.style.opacity = "0"; return; }
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / max));
      const desktop = window.innerWidth >= 1100;
      // Travel in the side gutters so the mascot never intercepts navigation or buttons.
      const side = Math.cos(progress * Math.PI * 4) > 0 ? 1 : 0;
      const width = mascot.offsetWidth;
      const edge = 6;
      const x = desktop && side === 0 ? edge : Math.max(edge, window.innerWidth - width - edge);
      const bob = Math.sin(y / 35) * 7;
      const vertical = desktop ? -(1 - Math.cos(progress * Math.PI * 6)) * 30 : 0;
      mascot.style.transform = `translate3d(${x}px, ${bob + vertical}px, 0) rotate(${Math.sin(y / 65) * 6}deg)`;
      mascot.style.opacity = y > Math.min(420, window.innerHeight * .55) && progress < .985 ? "1" : "0";
      const pose = Math.min(2, Math.floor(progress * 9) % 3);
      if (pose !== lastPose) { mascot.dataset.pose = String(pose); lastPose = pose; }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return <div ref={root} className="guulak-traveler" data-pose="0" aria-hidden="true">
    {poses.map((pose) => <Image key={pose} src={brandImage(pose)} alt="" width={220} height={220} />)}
  </div>;
}
