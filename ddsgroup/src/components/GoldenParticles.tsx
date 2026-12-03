import { useEffect, useRef } from 'react';

// Heavily gold-weighted palette: warm golds, bright sparkles and champagne.
const GOLD_PALETTE = [
  '#F5A623', // warm gold
  '#F8B84A', // bright gold
  '#FFD97A', // champagne
  '#FCE1B6', // pale gold
  '#AF915F', // antique gold
  '#FFF8E6', // ivory sparkle
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulse: number;
  pulseSpeed: number;
  angle: number;
  driftSpeed: number;
  driftRadius: number;
  star: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

function hexToRgba(hex: string, alpha: number) {
  const sanitized = hex.replace('#', '');
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function GoldenParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false, lastX: -1000, lastY: -1000 });
  const dimsRef = useRef({ width: 0, height: 0, dpr: 1 });
  const rafRef = useRef<number>(0);
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctxRef.current = ctx;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      dimsRef.current = { width, height, dpr };
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const initParticles = () => {
      const { width, height } = dimsRef.current;
      const isMobile = width < 768;
      const count = isMobile ? 50 : Math.min(105, Math.floor((width * height) / 15000));
      particlesRef.current = Array.from({ length: count }, (_, i) => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        // First particles are bigger, brighter "hero" sparkles.
        const isStar = i % 12 === 0;
        const size = isStar ? Math.random() * 2 + 2.2 : Math.random() * 1.8 + 0.7;
        return {
          x,
          y,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          size,
          color: isStar
            ? GOLD_PALETTE[Math.floor(Math.random() * 3)] // brighter golds for stars
            : GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
          alpha: Math.random() * 0.35 + 0.45,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.04 + 0.015,
          angle: Math.random() * Math.PI * 2,
          driftSpeed: Math.random() * 0.001 + 0.0004,
          driftRadius: Math.random() * 36 + 18,
          star: isStar,
        };
      });
    };

    const onMove = (e: MouseEvent) => {
      const prev = { x: mouseRef.current.x, y: mouseRef.current.y };
      mouseRef.current = { ...mouseRef.current, x: e.clientX, y: e.clientY, active: true, lastX: prev.x, lastY: prev.y };

      if (!prefersReducedMotion) {
        // emit tiny golden sparks along the mouse path
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 6) {
          const steps = Math.min(3, Math.floor(dist / 10));
          for (let i = 0; i < steps; i++) {
            sparksRef.current.push({
              x: prev.x + (dx * i) / steps,
              y: prev.y + (dy * i) / steps,
              vx: (Math.random() - 0.5) * 1.2,
              vy: (Math.random() - 0.5) * 1.2,
              life: 1,
              maxLife: 1,
              size: Math.random() * 1.2 + 0.4,
            });
          }
        }
      }
    };

    const onLeave = () => {
      mouseRef.current = { ...mouseRef.current, x: -1000, y: -1000, active: false };
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) mouseRef.current = { ...mouseRef.current, x: t.clientX, y: t.clientY, active: true };
    };

    const drawStar = (p: Particle) => {
      const spikes = 4;
      const outer = p.size * 2.2;
      const inner = p.size * 0.9;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (Math.PI / spikes) * i - Math.PI / 2;
        const px = p.x + Math.cos(a) * r;
        const py = p.y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = hexToRgba(p.color, p.alpha + 0.15);
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawParticle = (p: Particle) => {
      if (p.star) {
        drawStar(p);
        return;
      }
      ctx.beginPath();
      const glow = p.size * 4;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow);
      const rgba = hexToRgba(p.color, p.alpha);
      const rgbaCore = hexToRgba(p.color, Math.min(1, p.alpha + 0.35));
      g.addColorStop(0, rgbaCore);
      g.addColorStop(0.35, rgba);
      g.addColorStop(1, hexToRgba(p.color, 0));
      ctx.fillStyle = g;
      ctx.arc(p.x, p.y, glow, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawConnections = () => {
      const particles = particlesRef.current;
      const maxDist = 150;
      const maxDistSq = maxDist * maxDist;

      for (let i = 0; i < particles.length; i++) {
        let connections = 0;
        for (let j = i + 1; j < particles.length && connections < 3; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / maxDist) * 0.28;
            ctx.beginPath();
            ctx.strokeStyle = hexToRgba('#F5A623', opacity);
            ctx.lineWidth = 0.7;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            connections++;
          }
        }
      }
    };

    const animate = () => {
      if (!visibleRef.current) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      const { width, height } = dimsRef.current;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          // gentle organic drift
          p.angle += p.driftSpeed;
          const driftX = Math.cos(p.angle) * p.driftRadius * 0.014;
          const driftY = Math.sin(p.angle) * p.driftRadius * 0.014;

          // mouse attraction (golden swarm toward cursor)
          let mx = 0;
          let my = 0;
          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distSq = dx * dx + dy * dy;
            const attractRadius = 240;
            if (distSq < attractRadius * attractRadius && distSq > 900) {
              const dist = Math.sqrt(distSq);
              const force = (attractRadius - dist) / attractRadius;
              const pull = force * 0.95;
              mx = (dx / dist) * pull;
              my = (dy / dist) * pull;
            }
          }

          p.x += p.vx + driftX + mx;
          p.y += p.vy + driftY + my;

          // soft wrap around edges
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;

          // pulse alpha for sparkle
          p.pulse += p.pulseSpeed;
          p.alpha = 0.45 + Math.sin(p.pulse) * 0.22;
        }

        drawParticle(p);
      }

      drawConnections();

      // mouse sparks trail
      if (!prefersReducedMotion) {
        const sparks = sparksRef.current;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.025;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          const lifeRatio = s.life / s.maxLife;
          ctx.beginPath();
          ctx.fillStyle = hexToRgba('#FCE1B6', lifeRatio * 0.9);
          ctx.arc(s.x, s.y, s.size * lifeRatio, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // golden aura around cursor
      if (mouse.active && !prefersReducedMotion) {
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180);
        aura.addColorStop(0, hexToRgba('#F5A623', 0.16));
        aura.addColorStop(0.45, hexToRgba('#F5A623', 0.06));
        aura.addColorStop(1, hexToRgba('#F5A623', 0));
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => { visibleRef.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('touchmove', onTouchMove);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
