/**
 * Floating Food Characters Screensaver Animation
 * Four decorative food characters (Burger, Dosa, Samosa, Fries)
 * Drifting continuously, bouncing off edges/corners, rotating gently.
 * Pointer-events-none, behind main content (z-0), respects prefers-reduced-motion.
 */
import React, { useEffect, useRef, useState } from 'react';

interface FoodEntity {
  id: string;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vRot: number;
  size: number;
  type: 'burger' | 'dosa' | 'samosa' | 'fries';
}

interface FloatingFoodProps {
  enabled?: boolean;
}

export const FloatingFoodCharacters: React.FC<FloatingFoodProps> = ({ enabled = true }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const entitiesRef = useRef<FoodEntity[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    // Check system reduced motion setting
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    // Initialize entities with different positions, speeds, and directions
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const baseSize = isMobile ? 54 : 76;
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;

    entitiesRef.current = [
      {
        id: 'burger',
        name: 'Bubbly Burger',
        type: 'burger',
        x: Math.max(20, w * 0.12),
        y: Math.max(40, h * 0.2),
        vx: 0.65,
        vy: 0.52,
        angle: 4,
        vRot: 0.22,
        size: baseSize,
      },
      {
        id: 'dosa',
        name: 'Crispy Dosa',
        type: 'dosa',
        x: Math.max(40, w * 0.78),
        y: Math.max(60, h * 0.25),
        vx: -0.58,
        vy: 0.68,
        angle: -8,
        vRot: -0.18,
        size: baseSize * 1.05,
      },
      {
        id: 'samosa',
        name: 'Spicy Samosa',
        type: 'samosa',
        x: Math.max(30, w * 0.25),
        y: Math.max(100, h * 0.72),
        vx: 0.72,
        vy: -0.48,
        angle: 12,
        vRot: 0.28,
        size: baseSize * 0.95,
      },
      {
        id: 'fries',
        name: 'Golden Fries',
        type: 'fries',
        x: Math.max(50, w * 0.82),
        y: Math.max(120, h * 0.76),
        vx: -0.62,
        vy: -0.56,
        angle: -6,
        vRot: -0.24,
        size: baseSize,
      },
    ];

    if (prefersReducedMotion || !enabled) {
      // Force one render for static resting positions
      setTick((t) => t + 1);
      return;
    }

    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 16.666, 2.5); // cap frame delta
      lastTime = currentTime;

      const currentW = window.innerWidth;
      const currentH = window.innerHeight;

      entitiesRef.current.forEach((entity) => {
        // Update position
        entity.x += entity.vx * dt;
        entity.y += entity.vy * dt;
        entity.angle += entity.vRot * dt;

        // Bounce horizontally
        if (entity.x <= 10) {
          entity.x = 10;
          entity.vx = Math.abs(entity.vx);
          // slight random nudge to keep trajectory natural
          entity.vy += (Math.random() - 0.5) * 0.08;
        } else if (entity.x + entity.size >= currentW - 10) {
          entity.x = currentW - entity.size - 10;
          entity.vx = -Math.abs(entity.vx);
          entity.vy += (Math.random() - 0.5) * 0.08;
        }

        // Bounce vertically
        if (entity.y <= 10) {
          entity.y = 10;
          entity.vy = Math.abs(entity.vy);
          entity.vx += (Math.random() - 0.5) * 0.08;
        } else if (entity.y + entity.size >= currentH - 10) {
          entity.y = currentH - entity.size - 10;
          entity.vy = -Math.abs(entity.vy);
          entity.vx += (Math.random() - 0.5) * 0.08;
        }

        // Keep speeds clamped within comfortable gentle range
        const speed = Math.hypot(entity.vx, entity.vy);
        const targetSpeed = 0.85;
        if (speed > 1.4) {
          entity.vx *= 0.98;
          entity.vy *= 0.98;
        } else if (speed < 0.4) {
          entity.vx *= 1.05;
          entity.vy *= 1.05;
        }
      });

      setTick((t) => (t + 1) % 10000);
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [enabled, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none opacity-85"
    >
      {entitiesRef.current.map((entity) => (
        <div
          key={entity.id}
          className="absolute transition-transform duration-75 will-change-transform drop-shadow-md"
          style={{
            transform: `translate3d(${entity.x}px, ${entity.y}px, 0) rotate(${entity.angle}deg)`,
            width: `${entity.size}px`,
            height: `${entity.size}px`,
          }}
        >
          {renderCharacterGraphic(entity.type)}
        </div>
      ))}
    </div>
  );
};

function renderCharacterGraphic(type: 'burger' | 'dosa' | 'samosa' | 'fries') {
  switch (type) {
    case 'burger':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-sm">
          {/* Top Bun */}
          <path
            d="M 12 46 C 12 24 30 14 50 14 C 70 14 88 24 88 46 Z"
            fill="#E09F3E"
            stroke="#9E5A18"
            strokeWidth="2.5"
          />
          {/* Sesame seeds */}
          <ellipse cx="34" cy="26" rx="2.2" ry="1.4" fill="#FFF2D6" transform="rotate(-15 34 26)" />
          <ellipse cx="50" cy="22" rx="2.2" ry="1.4" fill="#FFF2D6" />
          <ellipse cx="66" cy="27" rx="2.2" ry="1.4" fill="#FFF2D6" transform="rotate(20 66 27)" />
          <ellipse cx="42" cy="33" rx="2" ry="1.3" fill="#FFF2D6" transform="rotate(10 42 33)" />
          <ellipse cx="58" cy="34" rx="2" ry="1.3" fill="#FFF2D6" transform="rotate(-10 58 34)" />

          {/* Melted Cheese Slice */}
          <polygon
            points="14,50 86,50 82,58 64,55 52,66 40,55 18,58"
            fill="#FFB703"
            stroke="#D97706"
            strokeWidth="1.5"
          />

          {/* Veg Patty */}
          <rect
            x="14"
            y="56"
            width="72"
            height="14"
            rx="7"
            fill="#603813"
            stroke="#3E2207"
            strokeWidth="2"
          />

          {/* Crispy Lettuce Frills */}
          <path
            d="M 10 49 Q 18 44 26 50 Q 34 44 42 50 Q 50 44 58 50 Q 66 44 74 50 Q 82 44 90 49 L 88 53 L 12 53 Z"
            fill="#55A630"
          />

          {/* Bottom Bun */}
          <path
            d="M 16 68 C 16 68 18 84 50 84 C 82 84 84 68 84 68 Z"
            fill="#E09F3E"
            stroke="#9E5A18"
            strokeWidth="2.5"
          />

          {/* Cheerful Kawaii Face */}
          <circle cx="38" cy="38" r="3.2" fill="#2E1C0C" />
          <circle cx="39.2" cy="36.8" r="1.1" fill="#FFFFFF" />
          <circle cx="62" cy="38" r="3.2" fill="#2E1C0C" />
          <circle cx="63.2" cy="36.8" r="1.1" fill="#FFFFFF" />
          <path d="M 46 41 Q 50 46 54 41" fill="none" stroke="#2E1C0C" strokeWidth="2" strokeLinecap="round" />
          {/* Rosy Cheeks */}
          <circle cx="31" cy="42" r="3.2" fill="#F43F5E" opacity="0.6" />
          <circle cx="69" cy="42" r="3.2" fill="#F43F5E" opacity="0.6" />
        </svg>
      );

    case 'dosa':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-sm">
          {/* Banana Leaf Backdrop accent */}
          <ellipse cx="50" cy="58" rx="44" ry="24" fill="#6A994E" opacity="0.4" />

          {/* Golden Rolled Dosa Body */}
          <path
            d="M 10 52 C 10 38 32 30 52 30 C 74 30 92 40 92 54 C 92 68 70 76 48 76 C 26 76 10 66 10 52 Z"
            fill="#DE9B47"
            stroke="#A45A1A"
            strokeWidth="2.5"
          />

          {/* Roasted Crisp Patches & Spiral Roll Texture */}
          <path d="M 22 45 Q 36 38 54 40 Q 72 42 82 50" fill="none" stroke="#B86F21" strokeWidth="3" opacity="0.8" />
          <path d="M 18 56 Q 38 52 64 54 Q 78 56 86 60" fill="none" stroke="#8C470E" strokeWidth="2.5" />
          <ellipse cx="64" cy="46" rx="6" ry="3" fill="#8C470E" opacity="0.6" />
          <ellipse cx="36" cy="58" rx="7" ry="3.5" fill="#8C470E" opacity="0.5" />

          {/* Little Dish of Coconut Chutney */}
          <circle cx="76" cy="26" r="13" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.8" />
          <circle cx="76" cy="26" r="10.5" fill="#FAFAF9" />
          {/* Mustard seed & curry leaf garnish */}
          <circle cx="74" cy="24" r="1.2" fill="#1E293B" />
          <circle cx="78" cy="27" r="1.1" fill="#1E293B" />
          <path d="M 75 25 Q 77 22 79 24" stroke="#15803D" strokeWidth="1.5" fill="none" />

          {/* Cheerful Face */}
          <circle cx="36" cy="44" r="3" fill="#2E1C0C" />
          <circle cx="37" cy="43" r="1" fill="#FFF" />
          <circle cx="50" cy="45" r="3" fill="#2E1C0C" />
          <circle cx="51" cy="44" r="1" fill="#FFF" />
          <path d="M 40 50 Q 43 54 47 50" fill="none" stroke="#2E1C0C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30" cy="47" r="2.8" fill="#F43F5E" opacity="0.55" />
          <circle cx="56" cy="48" r="2.8" fill="#F43F5E" opacity="0.55" />
        </svg>
      );

    case 'samosa':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-sm">
          {/* Crisp Triangular Samosa Body */}
          <path
            d="M 50 14 C 52 14 56 18 78 62 C 86 78 76 86 50 86 C 24 86 14 78 22 62 Z"
            fill="#E09F3E"
            stroke="#9E5A18"
            strokeWidth="2.5"
          />

          {/* Crispy Fold Creases */}
          <path d="M 50 18 L 50 84" fill="none" stroke="#B86F21" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M 50 46 Q 34 60 22 66" fill="none" stroke="#A45A1A" strokeWidth="2.2" />
          <path d="M 50 46 Q 66 60 78 66" fill="none" stroke="#A45A1A" strokeWidth="2.2" />

          {/* Flaky blister spots */}
          <circle cx="34" cy="52" r="2" fill="#9E5A18" opacity="0.6" />
          <circle cx="64" cy="48" r="2.2" fill="#9E5A18" opacity="0.6" />
          <circle cx="44" cy="68" r="2.5" fill="#9E5A18" opacity="0.6" />
          <circle cx="58" cy="72" r="1.8" fill="#9E5A18" opacity="0.6" />

          {/* Crimped Base */}
          <path
            d="M 24 82 Q 30 87 36 83 Q 42 88 50 83 Q 58 88 64 83 Q 70 87 76 82"
            fill="none"
            stroke="#7C3B07"
            strokeWidth="2.5"
          />

          {/* Friendly Face */}
          <circle cx="41" cy="40" r="3" fill="#2E1C0C" />
          <circle cx="42" cy="39" r="1" fill="#FFF" />
          <circle cx="59" cy="40" r="3" fill="#2E1C0C" />
          <circle cx="60" cy="39" r="1" fill="#FFF" />
          <path d="M 47 47 Q 50 51 53 47" fill="none" stroke="#2E1C0C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="35" cy="44" r="2.8" fill="#F43F5E" opacity="0.6" />
          <circle cx="65" cy="44" r="2.8" fill="#F43F5E" opacity="0.6" />
        </svg>
      );

    case 'fries':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-sm">
          {/* Golden French Fry Sticks in background */}
          <rect x="24" y="16" width="9" height="42" rx="3" fill="#FCD34D" stroke="#D97706" strokeWidth="1.8" transform="rotate(-16 28 37)" />
          <rect x="36" y="12" width="10" height="46" rx="3" fill="#FBBF24" stroke="#D97706" strokeWidth="1.8" transform="rotate(-6 41 35)" />
          <rect x="49" y="10" width="10" height="48" rx="3" fill="#FCD34D" stroke="#D97706" strokeWidth="1.8" transform="rotate(4 54 34)" />
          <rect x="62" y="15" width="9" height="42" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" transform="rotate(18 66 36)" />
          <rect x="30" y="22" width="9" height="34" rx="2.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" transform="rotate(-24 34 39)" />
          <rect x="58" y="20" width="9" height="36" rx="2.5" fill="#FCD34D" stroke="#D97706" strokeWidth="1.5" transform="rotate(22 62 38)" />

          {/* Red Fries Box Carton */}
          <path
            d="M 22 46 C 22 46 36 52 50 52 C 64 52 78 46 78 46 L 72 88 C 72 90 68 92 50 92 C 32 92 28 90 28 88 Z"
            fill="#E63946"
            stroke="#B91C1C"
            strokeWidth="2.5"
          />

          {/* Gold Crest / University star accent on box */}
          <circle cx="50" cy="74" r="8" fill="#FDE047" opacity="0.9" />
          <path d="M 50 69 L 52 73 L 56 73 L 53 76 L 54 80 L 50 77 L 46 80 L 47 76 L 44 73 L 48 73 Z" fill="#B45309" />

          {/* Cheerful Kawaii Face on Carton */}
          <circle cx="41" cy="62" r="2.8" fill="#FFFFFF" />
          <circle cx="41" cy="62" r="1.8" fill="#1E293B" />
          <circle cx="59" cy="62" r="2.8" fill="#FFFFFF" />
          <circle cx="59" cy="62" r="1.8" fill="#1E293B" />
          <path d="M 47 66 Q 50 70 53 66" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="34" cy="65" r="2.5" fill="#FECDD3" opacity="0.8" />
          <circle cx="66" cy="65" r="2.5" fill="#FECDD3" opacity="0.8" />
        </svg>
      );
  }
}
