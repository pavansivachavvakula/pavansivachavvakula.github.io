import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'cyan' | 'violet' | 'emerald';
}

export function NeuralCloudCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let nodes: NodePoint[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const initNodes = () => {
      const area = width * height;
      const targetCount = Math.min(54, Math.max(22, Math.floor(area / 25000)));
      const hues: NodePoint['hue'][] = ['cyan', 'cyan', 'violet', 'violet', 'emerald'];

      nodes = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        radius: 1.5 + Math.random() * 1.5,
        hue: hues[i % hues.length],
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const getColor = (hue: NodePoint['hue'], alpha: number) => {
      const isDark = themeRef.current === 'dark';
      if (hue === 'violet') {
        return isDark
          ? `rgba(129, 140, 248, ${alpha})`
          : `rgba(79, 70, 229, ${alpha})`;
      }
      if (hue === 'emerald') {
        return isDark
          ? `rgba(52, 211, 153, ${alpha})`
          : `rgba(5, 150, 105, ${alpha})`;
      }
      return isDark
        ? `rgba(56, 189, 248, ${alpha})`
        : `rgba(2, 132, 199, ${alpha})`;
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const linkDistance = width < 640 ? 115 : 145;
      const pointerDistance = 170;

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];

        if (animate) {
          if (pointer.active) {
            const dx = node.x - pointer.x;
            const dy = node.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < pointerDistance * pointerDistance) {
              const dist = Math.sqrt(distSq);
              const force = ((pointerDistance - dist) / pointerDistance) * 0.022;
              node.vx += (dx / dist) * force;
              node.vy += (dy / dist) * force;
            }
          }

          node.vx *= 0.992;
          node.vy *= 0.992;

          const speed = Math.hypot(node.vx, node.vy);
          if (speed > 0.68) {
            node.vx = (node.vx / speed) * 0.68;
            node.vy = (node.vy / speed) * 0.68;
          } else if (speed < 0.1) {
            node.vx += (Math.random() - 0.5) * 0.035;
            node.vy += (Math.random() - 0.5) * 0.035;
          }

          node.x += node.vx;
          node.y += node.vy;

          if (node.x <= 0 || node.x >= width) {
            node.vx *= -1;
            node.x = Math.max(0, Math.min(width, node.x));
          }
          if (node.y <= 0 || node.y >= height) {
            node.vy *= -1;
            node.y = Math.max(0, Math.min(height, node.y));
          }
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDistance) {
            const baseAlpha = isDark ? 0.24 : 0.16;
            const alpha = (1 - dist / linkDistance) * baseAlpha;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = getColor(
              node.hue === 'violet' || other.hue === 'violet' ? 'violet' : 'cyan',
              alpha
            );
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = node.x - pointer.x;
          const pdy = node.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < pointerDistance) {
            const alpha = (1 - pDist / pointerDistance) * (isDark ? 0.36 : 0.28);
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = getColor('cyan', alpha);
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = getColor(node.hue, isDark ? 0.72 : 0.58);
        ctx.fill();
      }
    };

    const loop = () => {
      drawFrame(true);
      animationId = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
