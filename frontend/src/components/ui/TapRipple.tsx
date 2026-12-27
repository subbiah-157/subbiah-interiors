import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/gsap';

interface BurstItem {
  id: number;
  x: number;
  y: number;
}

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function TapRipple() {
  const [bursts, setBursts] = useState<BurstItem[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let nextId = 0;
    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const id = ++nextId;
      setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 460);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {bursts.map((b) => (
        <div
          key={b.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: b.x, top: b.y }}
        >
          {RAY_ANGLES.map((angle) => (
            <span
              key={angle}
              className="absolute left-0 top-0 block -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span className="tap-burst-ray block h-[9px] w-[2px] rounded-full bg-navy" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
