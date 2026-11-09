/**
 * FoodBurstCelebration Component
 * Explosive radial particle burst when an order is placed:
 * Exact food items ordered burst outwards from screen center with 3D physics,
 * rotating food badges, sparkle stars, and confetti ribbons.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Order } from '../types/index.ts';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vRot: number;
  scale: number;
  opacity: number;
  type: 'food' | 'sparkle' | 'confetti';
  foodImage?: string;
  foodName?: string;
  color?: string;
  size: number;
}

interface FoodBurstProps {
  order: Order | null;
  onComplete?: () => void;
}

const CONFETTI_COLORS = [
  '#DC2626', // Red 600
  '#EF4444', // Red 500
  '#F97316', // Orange 500
  '#F59E0B', // Amber 500
  '#FCD34D', // Yellow 300
  '#B91C1C', // Red 700
  '#FFF275',
];

export const FoodBurstCelebration: React.FC<FoodBurstProps> = ({ order, onComplete }) => {
  const [active, setActive] = useState(false);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number | null>(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!order) {
      setActive(false);
      return;
    }

    setActive(true);

    const w = typeof window !== 'undefined' ? window.innerWidth : 800;
    const h = typeof window !== 'undefined' ? window.innerHeight : 600;
    const originX = w / 2;
    const originY = h * 0.42;

    const newParticles: Particle[] = [];
    const orderedItems = order.items;

    // Create 16-24 food item particles from what was actually ordered
    const foodCount = Math.max(12, orderedItems.length * 4);
    for (let i = 0; i < foodCount; i++) {
      const item = orderedItems[i % orderedItems.length];
      const angleRad = (i / foodCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const speed = 7 + Math.random() * 9;

      newParticles.push({
        id: i,
        x: originX,
        y: originY,
        vx: Math.cos(angleRad) * speed,
        vy: Math.sin(angleRad) * speed - 3.5, // initial upward punch
        angle: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 8,
        scale: 0.2,
        opacity: 1,
        type: 'food',
        foodImage: item.image,
        foodName: item.name,
        size: typeof window !== 'undefined' && window.innerWidth < 640 ? 52 : 68,
      });
    }

    // Create 45 sparkling confetti & ribbon stars
    for (let i = 0; i < 45; i++) {
      const angleRad = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];

      newParticles.push({
        id: foodCount + i,
        x: originX,
        y: originY,
        vx: Math.cos(angleRad) * speed,
        vy: Math.sin(angleRad) * speed - 4,
        angle: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        scale: 0.3 + Math.random() * 0.8,
        opacity: 1,
        type: i % 2 === 0 ? 'sparkle' : 'confetti',
        color,
        size: 14 + Math.random() * 14,
      });
    }

    particlesRef.current = newParticles;

    let startTime = performance.now();
    const duration = 2800; // 2.8 seconds total

    const loop = (time: number) => {
      const elapsed = time - startTime;
      const progress = elapsed / duration;

      if (progress >= 1) {
        setActive(false);
        if (onComplete) onComplete();
        return;
      }

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Apply gentle gravity and air drag
        p.vy += 0.22;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.angle += p.vRot;

        // Scale up rapidly at first then stabilize
        if (progress < 0.15) {
          p.scale = Math.min(1.15, p.scale + 0.1);
        } else if (progress > 0.65) {
          p.opacity = Math.max(0, 1 - (progress - 0.65) / 0.35);
          p.scale *= 0.99;
        }
      });

      setTick((t) => (t + 1) % 10000);
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [order, onComplete]);

  if (!active || !order) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden select-none">
      {/* Central Announcement Badge Flash */}
      <div className="absolute inset-x-0 top-[28%] flex flex-col items-center justify-center animate-in zoom-in-50 duration-300">
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white px-6 py-2.5 rounded-full shadow-2xl border-2 border-white/60 flex items-center gap-2 transform -rotate-1 scale-105">
          <span className="text-xl">🎉</span>
          <span className="font-display font-black text-sm sm:text-base tracking-wider uppercase drop-shadow">
            ORDER PLACED! KITCHEN FIRING UP
          </span>
          <span className="text-xl">🔥</span>
        </div>
      </div>

      {/* Bursting Particles Canvas / SVG Overlay */}
      {particlesRef.current.map((p) => {
        if (p.type === 'food') {
          return (
            <div
              key={p.id}
              className="absolute will-change-transform drop-shadow-xl"
              style={{
                left: `${p.x}px`,
                top: `${p.y}px`,
                transform: `translate(-50%, -50%) rotate(${p.angle}deg) scale(${p.scale})`,
                opacity: p.opacity,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
            >
              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-amber-300 bg-white shadow-lg p-0.5 relative group">
                <img
                  src={p.foodImage}
                  alt={p.foodName}
                  className="w-full h-full object-cover rounded-xl"
                />
                {/* Golden rim glow */}
                <div className="absolute inset-0 rounded-2xl ring-2 ring-red-500/40 pointer-events-none" />
              </div>
            </div>
          );
        }

        if (p.type === 'sparkle') {
          return (
            <div
              key={p.id}
              className="absolute will-change-transform"
              style={{
                left: `${p.x}px`,
                top: `${p.y}px`,
                transform: `translate(-50%, -50%) rotate(${p.angle}deg) scale(${p.scale})`,
                opacity: p.opacity,
              }}
            >
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <polygon points="12,0 15,9 24,12 15,15 12,24 9,15 0,12 9,9" />
              </svg>
            </div>
          );
        }

        // Ribbon confetti
        return (
          <div
            key={p.id}
            className="absolute will-change-transform rounded-xs"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              transform: `translate(-50%, -50%) rotate(${p.angle}deg) scale(${p.scale})`,
              opacity: p.opacity,
              width: `${p.size}px`,
              height: `${p.size * 0.4}px`,
              backgroundColor: p.color,
            }}
          />
        );
      })}
    </div>
  );
};
