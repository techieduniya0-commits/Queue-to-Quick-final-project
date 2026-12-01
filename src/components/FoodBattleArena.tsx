/**
 * Mini Food Fight Widget
 * Small and simple continuous animation for the order waiting period on the main page.
 * Burger and Samosa fight using spoon and fork continuously.
 * Students can switch fighters with 1 click (e.g. Dosa and Rice, Noodles and Biryani).
 */
import React, { useState, useEffect } from 'react';
import { INITIAL_MENU_ITEMS } from '../data/menuData.ts';
import { Swords, Clock, Sparkles } from 'lucide-react';

const FIGHT_PRESETS = [
  {
    id: 'burger-samosa',
    label: 'Burger vs Samosa',
    leftId: 'item-3', // Burger
    rightId: 'item-7', // Samosa
  },
  {
    id: 'dosa-rice',
    label: 'Dosa vs Rice',
    leftId: 'item-2', // Masala Dosa
    rightId: 'item-1', // Rice
  },
  {
    id: 'noodles-biryani',
    label: 'Noodles vs Biryani',
    leftId: 'item-8', // Noodles
    rightId: 'item-4', // Veg Biryani
  },
];

const FIGHT_CUTOUTS: Record<string, string> = {
  'item-1': '/assets/aistudio/rice_1cd53d4d_cutout.png',
  'item-2': '/assets/aistudio/masala_dosa_48fb62a0_cutout.png',
  'item-3': '/assets/aistudio/burger_cutout.png',
  'item-4': '/assets/aistudio/veg_briyani_centered_c6f78914_cutout.png',
  'item-5': '/assets/aistudio/idli-sticker-2_315a56e2_cutout.png',
  'item-6': '/assets/aistudio/sandwich_877fc456_cutout.png',
  'item-7': '/assets/aistudio/samosa_cutout.png',
  'item-8': '/assets/aistudio/noodles_5c3d1e2e_cutout.png',
  'item-9': '/assets/aistudio/tea_92ecb52f_cutout.png',
  'item-10': '/assets/aistudio/juice_2ad47cf9_cutout.png',
};

interface FoodBattleArenaProps {
  orderNumber?: string;
  counterNumber?: string;
  compact?: boolean;
}

export const FoodBattleArena: React.FC<FoodBattleArenaProps> = ({
  orderNumber,
  counterNumber,
  compact = false,
}) => {
  const [activePreset, setActivePreset] = useState(FIGHT_PRESETS[0]);
  const [clink, setClink] = useState(false);

  const leftItem =
    INITIAL_MENU_ITEMS.find((m) => m.id === activePreset.leftId) || INITIAL_MENU_ITEMS[2];
  const rightItem =
    INITIAL_MENU_ITEMS.find((m) => m.id === activePreset.rightId) || INITIAL_MENU_ITEMS[6];

  const leftImage = FIGHT_CUTOUTS[leftItem.id] || leftItem.image;
  const rightImage = FIGHT_CUTOUTS[rightItem.id] || rightItem.image;

  useEffect(() => {
    const timer = setInterval(() => {
      setClink(true);
      setTimeout(() => setClink(false), 500);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`w-full bg-gradient-to-r from-red-950/90 via-red-900/90 to-rose-950/90 text-white rounded-2xl p-3.5 sm:p-4 border border-red-800/40 shadow-md flex select-none gap-3 ${
        compact
          ? 'flex-col items-stretch'
          : 'flex-col lg:flex-row items-center justify-between'
      }`}
    >
      {/* Waiting Status Info */}
      <div
        className={`flex items-center gap-2.5 sm:gap-3 min-w-0 ${
          compact ? 'w-full' : 'w-full lg:w-auto justify-center lg:justify-start'
        }`}
      >
        <div className="w-9 h-9 rounded-xl bg-amber-400 text-black flex items-center justify-center font-bold shadow-xs shrink-0">
          <Clock className="w-4 h-4 animate-spin-slow" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center flex-wrap gap-1.5">
            <span className="text-xs font-bold text-amber-300 leading-snug">
              {orderNumber ? `Order #${orderNumber} Cooking` : 'Waiting Period Duel'}
            </span>
            {counterNumber && (
              <span className="text-[10px] bg-black/40 text-amber-200 px-1.5 py-0.5 rounded font-mono shrink-0">
                {counterNumber}
              </span>
            )}
          </div>
          <p className="text-[11px] text-white/75 leading-snug mt-0.5">
            Pass the wait with a mini food fight!
          </p>
        </div>
      </div>

      {/* Mini Continuous Fighting Arena: Transparent Cutouts with Fork & Spoon (No White Background) */}
      <div
        className={`relative shrink-0 flex items-center justify-between bg-black/45 rounded-xl border border-white/10 overflow-hidden ${
          compact
            ? 'h-16 w-full max-w-[272px] mx-auto px-3.5'
            : 'h-14 w-full max-w-[232px] sm:w-56 px-2.5'
        }`}
      >
        {/* Left Fighter with Fork */}
        <div className="relative flex items-center animate-mini-fight-left shrink-0">
          <img
            src={leftImage}
            alt={leftItem.name}
            className="w-11 h-11 object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)] select-none pointer-events-none"
          />
          {/* Mini Fork */}
          <span className="text-base -ml-1 transform rotate-45 select-none pointer-events-none animate-mini-fork">
            🍴
          </span>
        </div>

        {/* Center Clash Spark & Word */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
          {clink ? (
            <div className="flex flex-col items-center animate-ping">
              <span className="text-xs font-black text-amber-300">💥</span>
            </div>
          ) : (
            <span className="text-[10px] font-mono text-white/45 font-bold uppercase tracking-wider">
              vs
            </span>
          )}
        </div>

        {/* Right Fighter with Spoon */}
        <div className="relative flex items-center animate-mini-fight-right shrink-0">
          {/* Mini Spoon */}
          <span className="text-base -mr-1 transform -rotate-45 select-none pointer-events-none animate-mini-spoon">
            🥄
          </span>
          <img
            src={rightImage}
            alt={rightItem.name}
            className="w-11 h-11 object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)] transform scale-x-[-1] select-none pointer-events-none"
          />
        </div>
      </div>

      {/* Simple Fight Switcher: Burger vs Samosa, Dosa vs Rice, Noodles vs Biryani */}
      <div
        className={`flex items-center gap-1.5 flex-wrap ${
          compact ? 'justify-center' : 'justify-center lg:justify-end'
        }`}
      >
        {FIGHT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => setActivePreset(preset)}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
              activePreset.id === preset.id
                ? 'bg-amber-400 text-black shadow-xs font-black'
                : 'bg-white/10 hover:bg-white/20 text-white/85 border border-white/10'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};
