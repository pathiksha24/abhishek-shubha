"use client";

import { useEffect, useRef } from "react";

/** Slowly rising, twinkling gold specks. Pauses off-screen and for reduced motion. */
export function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type Dot = { x: number; y: number; r: number; vy: number; vx: number; tw: number; ts: number };
    let W = 0, H = 0, dots: Dot[] = [], raf = 0, running = true;
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const make = (anywhere: boolean): Dot => ({
      x: rand(0, W), y: anywhere ? rand(0, H) : H + 8, r: rand(0.5, 1.8),
      vy: rand(0.12, 0.38), vx: rand(-0.08, 0.08), tw: rand(0, 6.28), ts: rand(0.008, 0.022),
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: Math.min(60, Math.round((W * H) / 22000)) }, () => make(true));
    };

    const frame = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < dots.length; i++) {
        let p = dots[i];
        p.y -= p.vy; p.x += p.vx; p.tw += p.ts;
        if (p.y < -8) p = dots[i] = make(false);
        const a = 0.25 + 0.5 * Math.sin(p.tw);
        ctx.beginPath();
        ctx.fillStyle = `rgba(240, 214, 150, ${a.toFixed(3)})`;
        ctx.shadowColor = "rgba(240, 200, 110, .8)";
        ctx.shadowBlur = 6;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting;
      if (running && !was) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="gold-dust" aria-hidden="true" />;
}
