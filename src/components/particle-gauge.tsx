import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => false;

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function fitCanvas(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx as CanvasRenderingContext2D, w: rect.width, h: rect.height };
}

/* ---------------- 6 · Particle gauges ---------------- */
export function Gauge({ value, suffix, label, arc }: { value: number; suffix: string; label: string; arc: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>();
  const started = useRef<number | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    let raf = 0;
    let dims = { w: 0, h: 0, ctx: null as CanvasRenderingContext2D | null };
    const resize = () => {
      // 2x supersampling so the circular path renders smooth even on 1x displays
      const f = fitCanvas(canvas);
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * 2;
      canvas.width = Math.max(1, Math.round(f.w * dpr));
      canvas.height = Math.max(1, Math.round(f.h * dpr));
      const ctx2 = canvas.getContext('2d');
      if (ctx2) ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      dims = { ctx: ctx2, w: f.w, h: f.h };
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement as HTMLElement);
    const grains = Array.from({ length: 260 }, (_, i) => i / 260);
    const sparks: { dx: number; dy: number; vx: number; vy: number; life: number }[] = [];
    let hoverScale = 1;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { pointer.current = null; };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!inView) { started.current = null; return; } // replay the count-up on every entry into view
      const { ctx, w, h } = dims; if (!ctx || !w) return;
      const still = reducedMotion();
      const tt = still ? 0 : now;
      if (started.current === null) started.current = now;
      // looping count-up: fill over 2.8s, hold, then repeat every 9s while visible
      const elapsed = now - started.current;
      const cycleT = still ? 9999 : elapsed % 9000;
      const raw = still ? 1 : Math.min(1, cycleT / 2800);
      const e = 1 - Math.pow(1 - raw, 3);
      const target = arc * e;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      hoverScale += ((pointer.current ? 1.06 : 1) - hoverScale) * 0.12;
      const R = Math.min(w, h) * 0.38 * hoverScale;
      const START = Math.PI * 0.75, SWEEP = Math.PI * 1.5;
      // track
      ctx.strokeStyle = 'rgba(217,180,91,0.16)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, R, START, START + SWEEP); ctx.stroke();
      // solid progress arc under the particles so the fill always reads clearly
      if (target > 0.001) {
        ctx.save();
        ctx.strokeStyle = '#d9b45b'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(233,201,122,0.8)'; ctx.shadowBlur = 3;
        ctx.beginPath(); ctx.arc(cx, cy, R, START, START + SWEEP * target); ctx.stroke();
        ctx.restore();
      }
      // light pulse travelling around the filled arc (continuous motion at rest)
      if (!still && target > 0.05) {
        const pf = (tt / 3400) % 1;
        const pa = START + pf * SWEEP * target;
        const fade = Math.sin(Math.PI * pf);
        ctx.save();
        ctx.strokeStyle = `rgba(255,232,170,${0.75 * fade})`; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(255,214,120,0.9)'; ctx.shadowBlur = 5;
        ctx.beginPath(); ctx.arc(cx, cy, R, Math.max(START, pa - SWEEP * 0.05), Math.min(START + SWEEP * target, pa + SWEEP * 0.05)); ctx.stroke();
        ctx.restore();
      }
      // twinkling grains; brighten and stir near the pointer
      const px = pointer.current?.x ?? -9999, py = pointer.current?.y ?? -9999;
      for (const g of grains) {
        if (g > target) break;
        const a = START + g * SWEEP;
        const tail = Math.max(0, 1 - (target - g) * 6);
        const tw = still ? 0.5 : 0.5 + 0.5 * Math.sin(tt / 520 + g * 52);
        // grains sit exactly on the circle (twinkle is alpha-only) so the ring path stays true
        let gx = cx + Math.cos(a) * R, gy = cy + Math.sin(a) * R;
        const dx = gx - px, dy = gy - py, d2 = dx * dx + dy * dy;
        let stir = 0;
        if (d2 < 3600 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          stir = (60 - d) / 60;
          gx += (dx / d) * stir * 6; gy += (dy / d) * stir * 6;
        }
        const alpha = Math.min(1, 0.22 + tail * 0.4 + tw * 0.38 + stir * 0.5);
        ctx.fillStyle = `rgba(246,225,160,${alpha})`;
        ctx.beginPath(); ctx.arc(gx, gy, 1.0 + tail * 0.5 + stir * 1.2, 0, Math.PI * 2); ctx.fill();
      }
      // sparks drifting off the ring while filled
      if (!still && raw >= 1 && Math.random() < 0.08 && sparks.length < 40) {
        const a = START + Math.random() * SWEEP * target;
        const out = 0.12 + Math.random() * 0.3;
        sparks.push({ dx: Math.cos(a) * R, dy: Math.sin(a) * R, vx: Math.cos(a) * out + (Math.random() - 0.5) * 0.2, vy: Math.sin(a) * out - 0.4 - Math.random() * 0.3, life: 1 });
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.dx += s.vx; s.dy += s.vy; s.vy -= 0.006; s.life -= 0.016;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(255,${Math.round(190 + s.life * 50)},110,${s.life * 0.9})`;
        ctx.beginPath(); ctx.arc(cx + s.dx, cy + s.dy, 0.7 + s.life * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      // pulsing glowing head at the arc end
      if (target > 0.001) {
        const ha = START + SWEEP * target;
        const hx = cx + Math.cos(ha) * R, hy = cy + Math.sin(ha) * R;
        const hr = still ? 12 : 11 + Math.sin(tt / 280) * 3.5;
        const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
        hg.addColorStop(0, 'rgba(255,240,200,0.95)'); hg.addColorStop(1, 'rgba(255,190,80,0)');
        ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f3dc9a'; ctx.font = `600 ${Math.round(Math.min(w, h) * 0.21)}px Montserrat, sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(value * e)}${suffix}`, cx, cy + Math.min(w, h) * 0.08);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave); };
  }, [inView, value, suffix, arc]);
  const replay = () => { started.current = null; };
  return (
    <div
      ref={wrapRef}
      className="ad-gauge"
      role="button"
      tabIndex={0}
      title="Click to replay the count-up"
      aria-label={`${value}${suffix} ${label} — activate to replay animation`}
      onClick={replay}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } }}
    >
      <canvas ref={ref} className="ad-canvas" aria-label={`${value}${suffix} ${label}`} />
      <p>{label}</p>
      <span className="ad-gauge-replay">↻ Hover to stir · Click to replay</span>
    </div>
  );
}
