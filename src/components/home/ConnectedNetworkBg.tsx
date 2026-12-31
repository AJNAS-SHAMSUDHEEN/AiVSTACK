"use client";

import { useEffect, useRef } from "react";

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const NODE_COLORS = ["#0891B2", "#4338CA", "#6366F1"];

export function ConnectedNetworkBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes: NetworkNode[] = [];
    let lastTime = performance.now();

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    const initNodes = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 18 : width < 1024 ? 28 : 38;
      const nextNodes: NetworkNode[] = [];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.08 + Math.random() * 0.11;
        nextNodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.4 + Math.random() * 1.1,
          color: NODE_COLORS[i % NODE_COLORS.length],
        });
      }
      nodes = nextNodes;
    };

    initNodes();

    const handleResize = () => {
      initNodes();
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const render = (now: number) => {
      animationId = requestAnimationFrame(render);
      if (document.hidden) return;

      const dt = Math.min(2.0, Math.max(0.4, (now - lastTime) / 16.667));
      lastTime = now;

      const targetStrength = pointer.active && !prefersReducedMotion ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.05;

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.08;
        pointer.y += (pointer.targetY - pointer.y) * 0.08;
      }

      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 640 ? 125 : 155;
      const pointerRadius = 150;

      // Very slow, calm ambient drift so text stays the primary focus
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;

          if (n.x < 0 || n.x > width) {
            n.vx *= -1;
            n.x = Math.max(0, Math.min(width, n.x));
          }
          if (n.y < 0 || n.y > height) {
            n.vy *= -1;
            n.y = Math.max(0, Math.min(height, n.y));
          }
        }
      }

      // Draw subtle interconnected lines between drifting dots
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.21;
            ctx.strokeStyle = `rgba(67, 56, 202, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Gentle, damped cursor connection lines without rapid snapping
        if (pointer.strength > 0.02) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < pointerRadius) {
            const pAlpha = (1 - pDist / pointerRadius) * 0.28 * pointer.strength;
            ctx.strokeStyle = `rgba(99, 102, 241, ${pAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw sparse dots with clear yet unobtrusive visibility
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let dotAlpha = 0.45;

        if (pointer.strength > 0.02) {
          const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (pDist < pointerRadius) {
            dotAlpha += (1 - pDist / pointerRadius) * 0.25 * pointer.strength;
          }
        }

        ctx.globalAlpha = dotAlpha;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block"
    />
  );
}
