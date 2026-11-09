/**
 * Sticky Mobile Cart Bar
 * Fixed near the bottom of the screen on mobile devices.
 * Gradient red theme with item count and price.
 */
import React from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export const StickyCartBar: React.FC = () => {
  const { cartCount, cartTotal, setIsCartDrawerOpen, viewMode } = useCanteen();

  if (viewMode !== 'student' || cartCount === 0) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-4 inset-x-0 px-4 z-30 pointer-events-none md:hidden">
      <div className="max-w-md mx-auto pointer-events-auto">
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="w-full h-13 rounded-2xl bg-gradient-to-r from-red-800 via-red-700 to-rose-600 text-white px-5 flex items-center justify-between shadow-xl shadow-red-900/30 active:scale-[0.98] transition-transform border border-red-500/30"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-bold text-xs">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div className="text-left">
              <span className="text-xs font-bold block leading-tight">View Cart</span>
              <span className="text-[11px] text-white/85">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono tabular-nums font-extrabold text-sm bg-white/20 px-2.5 py-1 rounded-lg">
              ₹{cartTotal}
            </span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </div>
        </button>
      </div>
    </div>
  );
};
