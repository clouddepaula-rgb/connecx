"use client";
import { useEffect, useRef } from "react";

export default function Orbit({ end = false }: { end?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      frame = 0,
      visible = false;
    const { sin, cos, PI } = Math;
    const gradient = ctx.createRadialGradient(-0.35, -0.65, 0.04, 0, 0, 1);
    [
      "#fff",
      "#ffcdaa",
      "#fb7732",
      "#832609",
      "#250d09",
      "#100906",
      "#fc6522",
      "#ffa86a",
    ].forEach((c, i) => gradient.addColorStop(i / 7, c));
    const metal = ctx.createLinearGradient(-0.7, -1, 0.7, 1);
    [
      "#151517",
      "#707277",
      "#fff",
      "#49494c",
      "#101014",
      "#aaa9a7",
      "#fff",
      "#19191d",
      "#656264",
    ].forEach((c, i) => metal.addColorStop(i / 8, c));
    function render() {
      if (!ctx) return;
      frame = 0;
      x += (tx - x) * 0.115;
      y += (ty - y) * 0.115;
      const box = el.getBoundingClientRect();
      const progress = motion.matches
        ? 0
        : Math.min(
            1,
            Math.max(
              0,
              end
                ? 1 - (box.top + box.height * 0.4) / innerHeight
                : scrollY / innerHeight,
            ),
          );
      const phase = x * 0.48 + progress * 1.6;
      ctx.resetTransform();
      ctx.clearRect(0, 0, 1000, 900);
      const points = [];
      // Project a torus knot. As the visitor scrolls, its two halves separate.
      const n = end ? 300 : 520;
      for (let i = 0; i < n; i++) {
        const t = (2 * PI * i) / n,
          side = i < n / 2 ? 1 : -1;
        const r = 231 + 105 * cos(3 * t + phase);
        const a = 2 * t - 0.65 + y * 0.26;
        const z = 145 * sin(3 * t + phase) + 70 * sin(a + phase);
        const scale = 890 / (1080 - z);
        const split = Math.max(0, progress - 0.18) * 315;
        const u = end ? ((i % (n / 2)) / (n / 2)) * 2 - 1 : 0;
        const X = end
          ? u * 300
          : scale * (r * cos(a) + z * x * 0.35) + side * split;
        const Y = end
          ? side * u * 300 + sin(9 * u) * 32 * (1 - progress)
          : scale * (r * sin(a) * 0.88 + z * (0.36 + y * 0.3));
        points.push({
          X,
          Y,
          z: end ? side * 100 + u : z,
          size: end
            ? 12 + progress * 56
            : scale * (82 + 22 * cos(t * 3 + phase)),
          i,
          angle: a + phase,
          orange: end ? side > 0 : sin(t + 0.6) > 0,
        });
      }
      points.sort((a, b) => a.z - b.z);
      for (const p of points) {
        ctx.setTransform(1, 0, 0, 1, 500 + p.X, 450 + p.Y);
        ctx.rotate(p.angle * 0.55 + p.i * 0.002);
        ctx.scale(p.size, p.size * 0.86);
        ctx.beginPath();
        ctx.arc(0, 0, 1, 0, PI * 2);
        ctx.fillStyle = p.orange ? gradient : metal;
        ctx.fill();
        ctx.strokeStyle = p.i % 4 === 0 ? "#ffffff96" : "#08050891";
        ctx.lineWidth = 0.014;
        ctx.stroke();
      }
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.003) wake();
    }
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(render);
    }
    function move(e: PointerEvent) {
      if (motion.matches || e.pointerType === "touch") return;
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
      wake();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    observer.observe(el);
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", wake, { passive: true });
    motion.addEventListener("change", wake);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", wake);
      motion.removeEventListener("change", wake);
    };
  }, [end]);
  return <canvas ref={ref} aria-hidden width="1000" height="900" />;
}
