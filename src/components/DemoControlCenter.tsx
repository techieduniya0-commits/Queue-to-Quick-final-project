/**
 * Demo Control Center Component
 * Dedicated space for prototype mode, floaters toggle, reset demo,
 * staff display switcher, and test timers.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { UNIVERSITY_NAME, CANTEEN_LOCATION } from '../data/menuData.ts';
import {
  SlidersHorizontal,
  MonitorPlay,
  RotateCcw,
  Sparkles,
  X,
  Clock,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Flame,
  ArrowRight,
} from 'lucide-react';

export const DemoControlCenter: React.FC = () => {
  const {
    viewMode,
    setViewMode,
    floatingFoodsEnabled,
    setFloatingFoodsEnabled,
    resetDemoData,
    receiptValidityMinutes,
    setReceiptValidityMinutes,
    orders,
  } = useCanteen();

  const [isOpen, setIsOpen] = useState(false);

  // If in staff display, don't show the floating widget (staff display has its own toolbar)
  if (viewMode === 'staff') return null;

  const activeKitchenCount = orders.filter(
    (o) => o.status === 'Paid' || o.status === 'Preparing' || o.status === 'Ready for pickup'
  ).length;

  return (
    <>
      {/* Floating Trigger Dock Button (Dedicated Space in Bottom Right or Left) */}
      <div className="fixed bottom-20 md:bottom-6 right-4 z-40 select-none">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-2xl transition-all border font-bold text-xs active:scale-95 ${
            isOpen
              ? 'bg-[#1A0A0D] text-white border-red-500/50 ring-2 ring-red-500/30'
              : 'bg-gradient-to-r from-red-800 via-red-700 to-rose-700 text-white border-white/20 hover:from-red-900 hover:to-rose-800'
          }`}
          title="Open Dedicated Prototype & Staff Controls"
        >
          <div className="relative flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-amber-300" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          </div>
          <span>Demo & Staff Panel</span>
          {activeKitchenCount > 0 && (
            <span className="font-mono text-[10px] bg-black/40 text-amber-300 px-1.5 py-0.2 rounded-full font-black">
              {activeKitchenCount}
            </span>
          )}
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Expandable Dedicated Control Center Popover */}
      {isOpen && (
        <div className="fixed bottom-32 md:bottom-20 right-4 z-40 w-84 sm:w-96 bg-[#180A0D] text-white rounded-3xl shadow-2xl border border-red-800/40 p-5 space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 to-amber-500 flex items-center justify-center shadow-xs">
                <SlidersHorizontal className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white">
                  Demo & Staff Control Center
                </h3>
                <span className="text-[10px] text-amber-300/80 font-mono">
                  Dedicated Testing Console
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Prototype Mode Status Banner */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Prototype Demo Mode
                </span>
              </div>
              <span className="text-[10px] bg-red-950 text-red-200 px-2 py-0.5 rounded font-mono">
                Active
              </span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              {UNIVERSITY_NAME} · {CANTEEN_LOCATION}. Simulated payments & multi-tab staff sync.
            </p>
          </div>

          {/* Action 1: Canteen Staff Display Switcher */}
          <div>
            <span className="text-[11px] font-bold text-white/60 uppercase tracking-wider block mb-1.5">
              Kitchen Display Mode
            </span>
            <button
              onClick={() => {
                setViewMode('staff');
                setIsOpen(false);
              }}
              className="w-full p-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black hover:from-amber-400 hover:to-orange-400 font-black text-xs flex items-center justify-between transition-all shadow-md group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-black/20 flex items-center justify-center">
                  <MonitorPlay className="w-4 h-4 text-black" />
                </div>
                <div className="text-left">
                  <span className="block text-xs font-black">Open Staff Kitchen Display</span>
                  <span className="text-[10px] opacity-80 font-normal">
                    Large counter Kanban screen ({activeKitchenCount} active orders)
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Action 2: Floaters Mode (Floating Food Characters) */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  Floating Food Characters
                </span>
                <span className="text-[10px] text-white/60">
                  Screensaver Burger, Dosa, Samosa & Fries
                </span>
              </div>
            </div>

            <button
              onClick={() => setFloatingFoodsEnabled(!floatingFoodsEnabled)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                floatingFoodsEnabled
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-xs'
                  : 'bg-white/10 text-white/50 hover:text-white'
              }`}
            >
              {floatingFoodsEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Action 3: Reset Demo Data */}
          <div>
            <button
              onClick={() => {
                resetDemoData();
                setIsOpen(false);
              }}
              className="w-full py-2.5 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white/90 text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-white/10"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              <span>Reset Sample Orders & Menu Data</span>
            </button>
          </div>

          {/* Action 4: Receipt Validity Timer Test Config */}
          <div className="pt-2 border-t border-white/10 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span className="flex items-center gap-1 font-semibold">
                <Clock className="w-3 h-3 text-amber-300" />
                <span>Receipt Validity:</span>
              </span>
              <span className="font-mono text-amber-300 font-bold">
                {receiptValidityMinutes} minutes
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[1, 5, 15].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setReceiptValidityMinutes(mins)}
                  className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all text-center ${
                    receiptValidityMinutes === mins
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  {mins} min {mins === 1 ? '(Test Expire)' : mins === 15 ? '(Default)' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
