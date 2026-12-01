import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';

type GlyphFieldProps = {
  className?: string;
  /** Grid spacing in px */
  step?: number;
  /** Cursor influence radius in px */
  radius?: number;
};

const GLYPHS = '01{}<>/=+*:·×#';

function hash(x: number, y: number, k: number): number {
  let h = (x * 374761393 + y * 668265263 + k * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/**
 * Cursor-reactive glyph field: a faint dot grid that turns into scrambling
 * code glyphs (lime at the core) around the pointer. Decorative only.
 * The pointer is tracked on the parent element, so place this as an
 * absolutely-positioned first child of the section it should react to.
 */
export default function GlyphField({className, step = 16, radius = 160}: GlyphFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = {x: -9999, y: -9999};
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const time = reduce ? 0 : t / 1000;
      const frame = Math.floor(time * 10);
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let gi = 0;
      for (let y = step / 2; y < h; y += step) {
        let gj = 0;
        for (let x = step / 2; x < w; x += step) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / radius);
          const n = hash(gi, gj, 7);
          if (near > 0.02) {
            const k = near > 0.45 ? frame : 0;
            const g = GLYPHS[Math.floor(hash(gi, gj, k) * GLYPHS.length)];
            const a = 0.15 + near * 0.85;
            ctx.fillStyle =
              near > 0.55 ? `rgba(208,222,11,${a})` : `rgba(245,245,240,${a * 0.6})`;
            ctx.fillText(g, x, y);
          } else if (n > 0.985) {
            const flick = 0.5 + 0.5 * Math.sin(time * 1.3 + n * 60);
            ctx.fillStyle = `rgba(245,245,240,${0.08 + 0.18 * flick})`;
            ctx.fillText(GLYPHS[Math.floor(hash(gi, gj, 3) * GLYPHS.length)], x, y);
          } else {
            const wave = 0.5 + 0.5 * Math.sin(x * 0.01 + y * 0.006 + time * 0.5);
            ctx.fillStyle = `rgba(245,245,240,${0.05 + 0.06 * wave})`;
            ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
          }
          gj++;
        }
        gi++;
      }
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (reduce) draw(0);
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      if (reduce) draw(0);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    io.observe(canvas);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    if (reduce) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [step, radius]);

  return <canvas ref={canvasRef} className={clsx('lr-glyph-field', className)} aria-hidden="true" />;
}
