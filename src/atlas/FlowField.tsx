import { useEffect, useRef } from 'react';

/**
 * A river drawn as a flow field.
 *  - velocity is derived from a stream function, so the field is divergence-free:
 *    tracers neither pile up nor thin out, as in incompressible flow
 *  - across the channel the speed follows a parabolic profile, fastest mid-stream
 *  - the cursor is a bridge pier: uniform flow plus a doublet (potential flow round a cylinder)
 *  - scrolling raises the stage: the channel widens past its bankfull lines and speeds up
 */

const PIER = 26; // px, matches the cursor ring

const rgb = (hex: string) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return `${n >> 16},${(n >> 8) & 255},${n & 255}`;
};

interface Props { paper?: string; water?: string; signal?: string; ink?: string }

export default function FlowField({ paper = '#fafaf8', water = '#213ba3', signal = '#c99a1c', ink = '#0d1a45' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const P = rgb(paper), Wc = rgb(water), S = rgb(signal), I = rgb(ink);

    let W = 1, H = 1, time = 0, stage = 0, targetStage = 0;
    const mouse = { x: 0, y: 0, on: false };
    type Tracer = { x: number; y: number; age: number; life: number; gold: boolean };
    let tracers: Tracer[] = [];

    const k1 = () => (2 * Math.PI) / Math.max(760, W * 0.9);
    const centre = (x: number) => H * 0.6 + H * 0.14 * Math.sin(x * k1() + 0.6 + time * 0.015) + H * 0.045 * Math.sin(x * k1() * 2.7 + 2.1);
    const slope = (x: number) => H * 0.14 * k1() * Math.cos(x * k1() + 0.6 + time * 0.015) + H * 0.045 * k1() * 2.7 * Math.cos(x * k1() * 2.7 + 2.1);
    const bankfull = () => H * 0.1;
    const half = () => H * (0.1 + 0.11 * stage);
    const speed = () => 78 + 70 * stage;

    const spawn = (t: Tracer, fresh = false) => {
      t.x = Math.random() * (W + 40) - 20;
      t.y = centre(t.x) + (Math.random() * 1.96 - 0.98) * half();
      t.life = 3.5 + Math.random() * 4;
      t.age = fresh ? Math.random() * t.life : 0;
      t.gold = Math.random() < 0.035;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = paper; ctx.fillRect(0, 0, W, H);
      const n = Math.round(Math.max(500, Math.min(2000, (W * H) / 700)));
      tracers = Array.from({ length: n }, () => { const t = { x: 0, y: 0, age: 0, life: 1, gold: false }; spawn(t, true); return t; });
    };

    // pier state, refreshed once per frame
    const pier = { on: false, U: 0, cos: 1, sin: 0 };
    const vel = (x: number, y: number, out: [number, number]) => {
      const w = half(), eta = (y - centre(x)) / w;
      let u = 0, v = 0;
      if (eta > -1 && eta < 1) { const f = speed() * (1 - eta * eta); u = f; v = f * slope(x); }
      if (pier.on) {
        const dx = x - mouse.x, dy = y - mouse.y, r2 = dx * dx + dy * dy;
        if (r2 < PIER * PIER) return false;
        // doublet in the frame aligned with the local stream direction
        const xr = dx * pier.cos + dy * pier.sin, yr = -dx * pier.sin + dy * pier.cos;
        const k = (pier.U * PIER * PIER) / (r2 * r2);
        const ud = -k * (xr * xr - yr * yr), vd = -k * 2 * xr * yr;
        u += ud * pier.cos - vd * pier.sin; v += ud * pier.sin + vd * pier.cos;
      }
      out[0] = u; out[1] = v;
      return true;
    };

    const buckets: number[][] = [[], [], [], []];
    const gold: number[] = [];
    const out: [number, number] = [0, 0];
    const bank = (offset: number) => {
      ctx.beginPath();
      for (let x = -10; x <= W + 10; x += 16) { const y = centre(x) + offset; if (x < 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
    };

    const step = (dt: number, fade: number) => {
      time += dt;
      stage += (targetStage - stage) * Math.min(1, dt * 2.5);
      pier.on = false;
      if (mouse.on) {
        const eta = (mouse.y - centre(mouse.x)) / half();
        if (eta > -1 && eta < 1) {
          const s = slope(mouse.x), n = Math.hypot(1, s);
          pier.on = true; pier.U = speed() * (1 - eta * eta) * n; pier.cos = 1 / n; pier.sin = s / n;
        }
      }

      ctx.fillStyle = `rgba(${P},${fade})`;
      ctx.fillRect(0, 0, W, H);

      // bankfull lines: where the river sits before the stage rises
      ctx.lineWidth = 1; ctx.setLineDash([2, 7]); ctx.strokeStyle = `rgba(${I},.2)`;
      bank(-bankfull()); bank(bankfull());
      ctx.setLineDash([]);

      buckets.forEach((b) => (b.length = 0)); gold.length = 0;
      const U = speed();
      for (const t of tracers) {
        t.age += dt;
        if (t.age > t.life || !vel(t.x, t.y, out)) { spawn(t); continue; }
        const sp = Math.hypot(out[0], out[1]);
        if (sp < 3 || t.x > W + 30) { spawn(t); continue; }
        const nx = t.x + out[0] * dt, ny = t.y + out[1] * dt;
        const a = Math.min(1, t.age / 0.5, (t.life - t.age) / 0.7) * Math.min(1, sp / U + 0.2);
        const target = t.gold ? gold : buckets[Math.min(3, Math.floor(a * 4))];
        target.push(t.x, t.y, nx, ny);
        t.x = nx; t.y = ny;
      }
      ctx.lineCap = 'round';
      buckets.forEach((b, i) => {
        if (!b.length) return;
        ctx.strokeStyle = `rgba(${Wc},${0.12 + i * 0.2})`; ctx.lineWidth = 1.15;
        ctx.beginPath();
        for (let j = 0; j < b.length; j += 4) { ctx.moveTo(b[j], b[j + 1]); ctx.lineTo(b[j + 2], b[j + 3]); }
        ctx.stroke();
      });
      if (gold.length) {
        ctx.strokeStyle = `rgba(${S},.95)`; ctx.lineWidth = 1.9;
        ctx.beginPath();
        for (let j = 0; j < gold.length; j += 4) { ctx.moveTo(gold[j], gold[j + 1]); ctx.lineTo(gold[j + 2], gold[j + 3]); }
        ctx.stroke();
      }
      if (pier.on) {
        ctx.fillStyle = paper; ctx.strokeStyle = `rgba(${I},.7)`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, PIER - 1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    };

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = e.pointerType === 'mouse'; };
    const onScroll = () => {
      targetStage = Math.min(1, window.scrollY / (window.innerHeight * 2.2));
      const f = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
      canvas.style.opacity = String(1 - f * 0.62);
    };

    resize(); onScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    if (reduce) {
      // a still frame of streamlines instead of motion
      for (let i = 0; i < 260; i++) step(1 / 60, 0.012);
      return () => { window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll); };
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    let raf = 0, last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      step(dt, 0.045);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, [paper, water, signal, ink]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, display: 'block', background: paper }} />;
}
