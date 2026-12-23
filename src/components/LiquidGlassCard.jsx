import { useRef } from 'react';

export default function LiquidGlassCard({
  children,
  className = '',
  strong = false,
  tiltStrength = 7,
  onClick,
  as: Tag = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    if (tiltStrength > 0 && window.matchMedia('(pointer: fine)').matches) {
      const rx = (0.5 - py) * tiltStrength;
      const ry = (px - 0.5) * tiltStrength;
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <Tag
      ref={cardRef}
      className={`liquid-glass ${strong ? 'liquid-glass-strong' : ''} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      {...props}
    >
      {children}
    </Tag>
  );
}
