"use client";

import { useEffect, useRef } from "react";

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  baseRadius: number;
  phase: number;
  speed: number;
}

export function DottedBrandMark() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let isVisible = true;
    let particles: Particle[] = [];
    let logicalSize = 520;
    let lastTime = performance.now();

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const buildParticles = (size: number) => {
      logicalSize = size;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = size;
      offscreen.height = size;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      // Tighter padding so the dotted AiVstack mark renders larger and fills the space
      const padding = size * 0.09;
      const innerSize = size - padding * 2;
      const scale = innerSize / 100;

      const chevrons = [
        { y1: 12, y2: 40, color: "#22D3EE" }, // Cyan top
        { y1: 38, y2: 66, color: "#6366F1" }, // Violet middle
        { y1: 64, y2: 92, color: "#4338CA" }, // Indigo bottom
      ];

      offCtx.lineCap = "round";
      offCtx.lineJoin = "round";
      offCtx.lineWidth = 14 * scale;

      for (const ch of chevrons) {
        offCtx.strokeStyle = ch.color;
        offCtx.beginPath();
        offCtx.moveTo(padding + 12 * scale, padding + ch.y1 * scale);
        offCtx.lineTo(padding + 50 * scale, padding + ch.y2 * scale);
        offCtx.lineTo(padding + 88 * scale, padding + ch.y1 * scale);
        offCtx.stroke();
      }

      const imageData = offCtx.getImageData(0, 0, size, size).data;
      const step = size < 360 ? 6 : 7;
      const nextParticles: Particle[] = [];

      for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
          const idx = (y * size + x) * 4;
          const alpha = imageData[idx + 3];
          if (alpha > 110) {
            const r = imageData[idx];
            const g = imageData[idx + 1];
            const b = imageData[idx + 2];
            nextParticles.push({
              homeX: x,
              homeY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              color: `rgb(${r}, ${g}, ${b})`,
              baseRadius: size < 360 ? 2.25 : 2.75,
              phase: (x * 0.032 + y * 0.042) % (Math.PI * 2),
              speed: 0.04 + ((x + y) % 5) * 0.0045,
            });
          }
        }
      }

      particles = nextParticles;
    };

    const updateSize = () => {
      const width = container.clientWidth || 460;
      const targetSize = Math.max(310, Math.min(560, Math.round(width)));
      buildParticles(targetSize);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;

      if (pointer.active) {
        pointer.vx = Math.max(-26, Math.min(26, nx - pointer.x));
        pointer.vy = Math.max(-26, Math.min(26, ny - pointer.y));
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }

      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("pointercancel", handlePointerLeave);

    let tick = 0;

    const render = (now: number) => {
      animationId = requestAnimationFrame(render);
      if (!isVisible) return;

      const dt = Math.min(2.0, Math.max(0.4, (now - lastTime) / 16.667));
      lastTime = now;
      tick += dt;

      pointer.vx *= Math.pow(0.84, dt);
      pointer.vy *= Math.pow(0.84, dt);

      ctx.clearRect(0, 0, logicalSize, logicalSize);

      const interactionRadius = logicalSize * 0.25;
      const springReturn = 0.135;
      const damping = Math.pow(0.82, dt);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const idleX = prefersReducedMotion ? 0 : Math.cos(tick * p.speed + p.phase) * 1.9;
        const idleY = prefersReducedMotion ? 0 : Math.sin(tick * p.speed * 1.2 + p.phase) * 1.9;
        const targetX = p.homeX + idleX;
        const targetY = p.homeY + idleY;

        if (pointer.active && !prefersReducedMotion) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < interactionRadius && dist > 0.01) {
            const falloff = 1 - dist / interactionRadius;
            const push = falloff * falloff * 9.8 * dt;
            const nx = dx / dist;
            const ny = dy / dist;

            const swirl = i % 2 === 0 ? 1 : -1;
            p.vx += nx * push + -ny * push * 0.44 * swirl + pointer.vx * falloff * 0.38;
            p.vy += ny * push + nx * push * 0.44 * swirl + pointer.vy * falloff * 0.38;
          }
        }

        p.vx += (targetX - p.x) * springReturn * dt;
        p.vy += (targetY - p.y) * springReturn * dt;
        p.vx *= damping;
        p.vy *= damping;

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const speedMag = Math.abs(p.vx) + Math.abs(p.vy);
        const dotRadius = Math.min(p.baseRadius + speedMag * 0.12, p.baseRadius * 1.55);

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointercancel", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex w-full max-w-[560px] items-center justify-center select-none"
    >
      <div
        className="pointer-events-none absolute inset-12 rounded-full bg-[var(--indigo)]/20 blur-3xl"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive dotted AiVstack brand mark that animates smoothly on cursor movement"
        className="relative z-10 cursor-pointer touch-none block"
      />
    </div>
  );
}
