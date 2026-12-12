import { useEffect, useRef } from 'react';

// Background: twinkling stars and a slowly turning asteroid belt
export default function AsteroidField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, mx = 0;

    const stars = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.4, p: Math.random() * 6.28 }));
    const rocks = Array.from({ length: 260 }, () => {
      const roll = Math.random();
      return {
        a: Math.random() * 6.28, d: 0.86 + Math.random() * 0.28, s: Math.random() * 3.2 + 1, spin: Math.random() * 6.28,
        shape: Array.from({ length: 6 }, () => 0.6 + Math.random() * 0.7),
        tint: roll < 0.12 ? '#22d3ee' : roll < 0.35 ? '#a78bfa' : '#8f8ca8'
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (calm) draw(0);
    };

    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      stars.forEach(s => {
        ctx.globalAlpha = 0.3 + 0.55 * Math.abs(Math.sin(t / 1500 + s.p));
        ctx.fillRect(s.x * w, s.y * h, s.r, s.r);
      });
      const cx = w * 0.5 + mx * 14, cy = h * 0.7, rx = w * 0.72, ry = h * 0.13, tilt = -0.16;
      rocks.forEach(r => {
        const a = r.a + t * 0.00003 * (1.5 - r.d);
        const x0 = Math.cos(a) * rx * r.d, y0 = Math.sin(a) * ry * r.d;
        const x = cx + x0 * Math.cos(tilt) - y0 * Math.sin(tilt);
        const y = cy + x0 * Math.sin(tilt) + y0 * Math.cos(tilt);
        const near = (Math.sin(a) + 1) / 2;            // 0 = far side of the belt, 1 = near side
        const size = r.s * (0.7 + 0.6 * near);
        ctx.globalAlpha = 0.4 + 0.5 * near;
        ctx.fillStyle = r.tint;
        ctx.beginPath();
        r.shape.forEach((k, i) => {
          const ang = r.spin + i * (Math.PI / 3);
          ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(ang) * size * k, y + Math.sin(ang) * size * k);
        });
        ctx.closePath();
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const loop = t => { draw(t); raf = requestAnimationFrame(loop); };
    const onMove = e => { mx = (e.clientX / w - 0.5) * 2; };

    resize();
    addEventListener('resize', resize);
    if (!calm) { addEventListener('pointermove', onMove); raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', onMove); };
  }, []);

  return <canvas ref={ref} className="xp-canvas" aria-hidden="true" />;
}