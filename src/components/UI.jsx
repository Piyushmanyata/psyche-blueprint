import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── Animated Section Wrapper ── */
export function AnimatedSection({ children, className = '', delay = 0, id }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref} id={id} className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Section Header ── */
export function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="section-header">
      {label && <span className="section-label">{label}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="section-divider" />
    </div>
  );
}

/* ── Stat Bar with Animation ── */
export function StatBar({ label, value, color, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div className="stat-bar" ref={ref}>
      <div className="stat-bar-header">
        <span className="stat-bar-label">{label}</span>
        <span className="stat-bar-value">{value}%</span>
      </div>
      <div className="stat-bar-track">
        <div
          className="stat-bar-fill"
          style={{
            width: isInView ? `${value}%` : '0%',
            background: color || 'linear-gradient(90deg, #a885ff, #ff6b9d)',
            transitionDelay: `${delay}s`,
          }}
        />
      </div>
    </div>
  );
}

/* ── Prose Block ── */
export function ProseBlock({ paragraphs }) {
  return (
    <div className="prose">
      {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    </div>
  );
}

/* ── Quote Block ── */
export function QuoteBlock({ text }) {
  return (
    <div className="quote-block">
      <p>{text}</p>
    </div>
  );
}

/* ── Animated Counter ── */
export function AnimatedCounter({ target, label, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div className="big-number">{count}%</div>
      <div className="big-number-label">{label}</div>
    </div>
  );
}

/* ── Particles Background ── */
export function Particles({ count = 40 }) {
  const colors = ['#b49aff', '#ff7bab', '#00d4ff', '#10f0f0', '#ffe066'];
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${6 + Math.random() * 8}s`,
    size: `${1 + Math.random() * 2.5}px`,
    color: colors[i % colors.length],
  }));
  return (
    <div className="particles">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left, width: p.size, height: p.size,
          animationDelay: p.delay, animationDuration: p.duration,
          background: p.color,
        }} />
      ))}
    </div>
  );
}

/* ── Floating Orbs ── */
export function FloatingOrbs() {
  return (
    <>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </>
  );
}
