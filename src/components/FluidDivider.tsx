"use client";

import { useEffect, useRef } from "react";

interface WispLayer {
  baseYRatio: number;
  amplitude: number;
  freq: number;
  speed: number;
  phase: number;
  thickness: number;
  color: string;
}

const WISP_LAYERS: WispLayer[] = [
  {
    baseYRatio: 0.42,
    amplitude: 26,
    freq: 0.0032,
    speed: 0.00055,
    phase: 0.4,
    thickness: 56,
    color: "rgba(158, 116, 50, 0.14)",
  },
  {
    baseYRatio: 0.56,
    amplitude: 30,
    freq: 0.0026,
    speed: -0.00042,
    phase: 2.1,
    thickness: 68,
    color: "rgba(158, 116, 50, 0.10)",
  },
  {
    baseYRatio: 0.48,
    amplitude: 20,
    freq: 0.0044,
    speed: 0.00072,
    phase: 4.0,
    thickness: 34,
    color: "rgba(255, 253, 249, 0.48)",
  },
  {
    baseYRatio: 0.62,
    amplitude: 18,
    freq: 0.0038,
    speed: 0.00048,
    phase: 1.3,
    thickness: 42,
    color: "rgba(140, 49, 43, 0.055)",
  },
];

export default function FluidDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isInView = true;

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
      energy: 0,
      targetEnergy: 0,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      pointer.energy += (pointer.targetEnergy - pointer.energy) * 0.05;

      const cursorPxX = pointer.x * width;
      const cursorPxY = pointer.y * height;

      // Subtle warm sandalwood aura following cursor
      if (pointer.energy > 0.01) {
        const aura = ctx.createRadialGradient(
          cursorPxX,
          cursorPxY,
          4,
          cursorPxX,
          cursorPxY,
          170
        );
        aura.addColorStop(0, `rgba(158, 116, 50, ${0.14 * pointer.energy})`);
        aura.addColorStop(0.55, `rgba(158, 116, 50, ${0.05 * pointer.energy})`);
        aura.addColorStop(1, "rgba(158, 116, 50, 0)");
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);
      }

      const step = Math.max(12, Math.floor(width / 64));

      // Swirling silk & incense ribbons
      for (const layer of WISP_LAYERS) {
        ctx.save();
        ctx.beginPath();

        const points: { x: number; y: number }[] = [];
        for (let x = -step; x <= width + step; x += step) {
          const t = time * layer.speed + layer.phase;
          const wave1 = Math.sin(x * layer.freq + t) * layer.amplitude;
          const wave2 =
            Math.cos(x * layer.freq * 1.65 - t * 1.3) *
            (layer.amplitude * 0.48);

          // Cursor ripple displacement
          const dx = x - cursorPxX;
          const baseY = height * layer.baseYRatio + wave1 + wave2;
          const dy = baseY - cursorPxY;
          const dist = Math.hypot(dx, dy);
          const influence =
            dist < 220 ? Math.pow(1 - dist / 220, 2) * pointer.energy : 0;
          const ripple =
            influence *
            Math.sin(dist * 0.045 - time * 0.004) *
            34;

          points.push({ x, y: baseY + ripple });
        }

        // Upper edge of silk ribbon
        ctx.moveTo(points[0].x, points[0].y - layer.thickness * 0.5);
        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const midX = (prev.x + curr.x) * 0.5;
          const midY = (prev.y + curr.y - layer.thickness) * 0.5;
          ctx.quadraticCurveTo(
            prev.x,
            prev.y - layer.thickness * 0.5,
            midX,
            midY
          );
        }

        // Lower edge back
        for (let i = points.length - 1; i >= 0; i--) {
          const p = points[i];
          const pinch =
            Math.sin((p.x / width) * Math.PI * 2 + time * 0.0005 + layer.phase) *
            (layer.thickness * 0.28);
          ctx.lineTo(p.x, p.y + layer.thickness * 0.5 + pinch);
        }

        ctx.closePath();
        ctx.filter = "blur(14px)";
        ctx.fillStyle = layer.color;
        ctx.fill();
        ctx.restore();
      }

      // Fine golden incense thread accent
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        const y =
          height * 0.5 +
          Math.sin(x * 0.0035 + time * 0.00065) * 18 +
          Math.cos(x * 0.007 - time * 0.0004) * 7;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(158, 116, 50, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now: number) => {
      if (isInView && !reducedMotion) {
        drawFrame(now);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      pointer.targetY = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
      pointer.targetEnergy = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetEnergy = 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );

    resize();
    drawFrame(0);
    observer.observe(container);

    window.addEventListener("resize", resize);
    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    container.addEventListener("pointerleave", handlePointerLeave);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-48 w-full overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#F6F0E6] to-[#F1EAE0]"
    >
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
      {/* Top & Bottom Edge Feathering */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#FAF6F0] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#F1EAE0] to-transparent" />
    </div>
  );
}
