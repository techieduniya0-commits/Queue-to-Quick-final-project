/**
 * 404 Page Not Found View
 * Warm cream background, gradient red branding, appetizing canteen-themed
 * illustration, and quick navigation back to student menu, active orders, and staff terminal.
 */
import React from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { CANTEEN_LOGO_PATH, UNIVERSITY_NAME, APP_TITLE } from '../data/menuData.ts';
import {
  UtensilsCrossed,
  Clock,
  MonitorPlay,
  ArrowLeft,
  Search,
  Compass,
  AlertCircle,
} from 'lucide-react';

export const NotFoundView: React.FC = () => {
  const { setViewMode, setCurrentTab } = useCanteen();

  const handleGoToMenu = () => {
    setViewMode('student');
    setCurrentTab('menu');
  };

  const handleGoToOrders = () => {
    setViewMode('student');
    setCurrentTab('my-orders');
  };

  const handleGoToStaff = () => {
    setViewMode('staff');
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1A1A1A] flex flex-col items-center justify-between px-4 py-8 relative selection:bg-red-500 selection:text-white">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-red-100/60 via-amber-50/40 to-transparent pointer-events-none" />

      {/* Top University Branding Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-6 border-b border-red-900/10 relative z-10">
        <div
          onClick={handleGoToMenu}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-xl bg-[#001D4A] p-1 border border-red-900/20 shadow-xs flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="University Crest"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-xl text-red-700 tracking-tight">
                {APP_TITLE}
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-800 rounded">
                CANTEEN
              </span>
            </div>
            <span className="text-xs text-gray-600 block">
              {UNIVERSITY_NAME}
            </span>
          </div>
        </div>

        <button
          onClick={handleGoToMenu}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-red-900/15 text-xs font-bold text-red-700 hover:bg-red-50 hover:border-red-600 transition-all shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Menu</span>
        </button>
      </header>

      {/* Main 404 Visual Content Card */}
      <main className="w-full max-w-2xl mx-auto my-auto py-10 relative z-10 text-center space-y-6">
        {/* Animated Canteen Plate Visual */}
        <div className="relative inline-block mx-auto">
          {/* Ceramic Plate Shadow Base */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto rounded-full bg-gradient-to-br from-amber-50 via-white to-orange-50 border-4 border-dashed border-red-300 shadow-2xl flex items-center justify-center relative p-4 group">
            {/* Center Lost Burger/Samosa Character */}
            <img
              src="/assets/aistudio/samosa_centerad_8ae3d525.jpeg"
              alt="Lost Samosa"
              className="w-32 h-32 sm:w-36 sm:h-36 object-contain drop-shadow-xl animate-bounce transition-transform group-hover:scale-110"
            />

            {/* Empty Plate Fork & Knife decorative badge */}
            <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-700 to-rose-600 text-white flex items-center justify-center shadow-lg border-2 border-white">
              <Search className="w-6 h-6 animate-pulse" />
            </div>

            {/* Mini floating question badge */}
            <div className="absolute -top-1 -left-1 px-3 py-1 rounded-full bg-amber-400 text-black text-xs font-black shadow-md border border-white">
              Empty Plate?
            </div>
          </div>
        </div>

        {/* 404 Headline */}
        <div className="space-y-2 max-w-lg mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/80 text-red-800 text-xs font-extrabold uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Error 404 · Page Not Found</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-black text-red-900 tracking-tight leading-tight">
            Looks like this dish isn't on our kitchen counter!
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            The page or counter order code you are looking for has been cleared from the kitchen table, moved to another station, or doesn't exist.
          </p>
        </div>

        {/* Quick Action Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-left">
          {/* Action 1: Student Menu */}
          <button
            onClick={handleGoToMenu}
            className="p-4 rounded-2xl bg-white border border-red-900/10 hover:border-red-600 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform mb-3">
              <UtensilsCrossed className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="font-display font-bold text-sm text-gray-900 block group-hover:text-red-700 transition-colors">
                Explore Canteen Menu
              </span>
              <span className="text-[11px] text-gray-500 block mt-0.5">
                Fresh hot meals, snacks & drinks
              </span>
            </div>
          </button>

          {/* Action 2: Track Orders */}
          <button
            onClick={handleGoToOrders}
            className="p-4 rounded-2xl bg-white border border-red-900/10 hover:border-amber-500 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform mb-3">
              <Clock className="w-5 h-5 text-black" />
            </div>
            <div>
              <span className="font-display font-bold text-sm text-gray-900 block group-hover:text-amber-800 transition-colors">
                My Active Orders
              </span>
              <span className="text-[11px] text-gray-500 block mt-0.5">
                Check pickup codes & prep status
              </span>
            </div>
          </button>

          {/* Action 3: Staff Terminal */}
          <button
            onClick={handleGoToStaff}
            className="p-4 rounded-2xl bg-white border border-red-900/10 hover:border-blue-600 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform mb-3">
              <MonitorPlay className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="font-display font-bold text-sm text-gray-900 block group-hover:text-blue-700 transition-colors">
                Staff Kitchen Display
              </span>
              <span className="text-[11px] text-gray-500 block mt-0.5">
                Counter 1 & 2 order management
              </span>
            </div>
          </button>
        </div>

        {/* Primary Return Button */}
        <div className="pt-2">
          <button
            onClick={handleGoToMenu}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white font-bold text-sm hover:from-red-800 hover:to-rose-700 transition-all shadow-md shadow-red-700/25 active:scale-95"
          >
            <Compass className="w-4 h-4 text-amber-300" />
            <span>Return to Canteen Homepage</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto pt-6 border-t border-red-900/10 text-center text-xs text-gray-500 relative z-10">
        <p>
          {APP_TITLE} · {UNIVERSITY_NAME} · Food Court Block C
        </p>
      </footer>
    </div>
  );
};
