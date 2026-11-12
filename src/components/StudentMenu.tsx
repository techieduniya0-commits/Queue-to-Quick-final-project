/**
 * Student Menu View
 * Gradient red theme, animated hero welcome, category filters (All, Meals, Snacks, Drinks),
 * and food grid displaying the 10 college canteen items.
 */
import React, { useState, useMemo } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { FoodCategory } from '../types/index.ts';
import { FoodCard } from './FoodCard.tsx';
import { FoodBattleArena } from './FoodBattleArena.tsx';
import {
  UtensilsCrossed,
  Search,
  Sparkles,
  Flame,
  Coffee,
  Soup,
  Clock,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';

const CATEGORIES: { label: FoodCategory; icon: React.ReactNode }[] = [
  { label: 'All', icon: <UtensilsCrossed className="w-3.5 h-3.5" /> },
  { label: 'Meals', icon: <Soup className="w-3.5 h-3.5" /> },
  { label: 'Snacks', icon: <Flame className="w-3.5 h-3.5" /> },
  { label: 'Drinks', icon: <Coffee className="w-3.5 h-3.5" /> },
];

export const StudentMenu: React.FC = () => {
  const { menuItems, currentStudent, orders, setActiveOrderId } = useCanteen();
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Check if student has a ready order to display a prominent banner
  const readyOrder = orders.find(
    (o) => o.studentName === currentStudent?.name && o.status === 'Ready for pickup'
  );

  // Check if student has an active order waiting in kitchen (Paid or Preparing)
  const waitingOrder = orders.find(
    (o) =>
      o.studentName === currentStudent?.name &&
      (o.status === 'Paid' || o.status === 'Preparing')
  );

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' ? true : item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Prominent Banner if any order is Ready for Pickup */}
      {readyOrder && (
        <div
          onClick={() => setActiveOrderId(readyOrder.id)}
          className="p-4 sm:p-5 rounded-3xl bg-amber-400 text-black shadow-lg border-2 border-amber-500 cursor-pointer hover:bg-amber-300 transition-all flex items-center justify-between gap-4 animate-bounce"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-black text-amber-300 flex items-center justify-center font-mono font-black text-lg">
              {readyOrder.pickupCode}
            </div>
            <div>
              <div className="font-display font-black text-base sm:text-lg flex items-center gap-2">
                <span>ORDER IS READY FOR PICKUP!</span>
                <span className="text-xs bg-black text-white px-2 py-0.5 rounded font-bold">
                  {readyOrder.counterNumber}
                </span>
              </div>
              <p className="text-xs font-semibold text-black/80">
                Order #{readyOrder.orderNumber} is hot on the counter. Tap here to show your receipt.
              </p>
            </div>
          </div>
          <span className="font-bold text-xs bg-black text-white px-4 py-2 rounded-xl shrink-0 hidden sm:inline">
            Show Code →
          </span>
        </div>
      )}

      {/* Clean Animated Hero Section in Gradient Red */}
      <section className="relative overflow-hidden rounded-3xl sm:rounded-4xl bg-gradient-to-br from-red-950 via-red-900 to-rose-950 text-white p-6 sm:p-8 shadow-xl border border-red-800/40">
        {/* Soft background accents */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-60 h-60 rounded-full bg-amber-500/15 blur-2xl pointer-events-none" />

        <div className="max-w-3xl space-y-3.5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-amber-300 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Welcome, {currentStudent?.name.split(' ')[0] || 'Scholar'}!</span>
            <span className="text-white/40">·</span>
            <span className="text-white/80 font-mono text-[11px]">{currentStudent?.srn}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Craving good food? <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200">
              Order ahead
            </span>
            , skip the long canteen queues.
          </h1>

          <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
            Freshly prepared South Indian dosas, fragrant veg biryani, crispy samosas, and refreshing juices ready for counter pickup.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3 sm:gap-5 text-xs text-white/80">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-300" />
              <span>5-8 min prep</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>100% Pure Veg</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-amber-300" />
              <span>Subsidized</span>
            </div>
          </div>
        </div>
      </section>

      {/* Order Waiting Period - Really Small & Simple Food Fight */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-1 text-xs">
          <div className="flex items-center gap-2 font-bold text-gray-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>Order Waiting Period</span>
            <span className="text-[11px] font-normal text-gray-500 hidden sm:inline">
              • Mini food fight while your order is cooking
            </span>
          </div>
          {waitingOrder && (
            <span className="text-[11px] font-bold text-amber-800 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-md">
              Order #{waitingOrder.orderNumber} in Kitchen ({waitingOrder.counterNumber})
            </span>
          )}
        </div>
        <FoodBattleArena
          orderNumber={waitingOrder?.orderNumber}
          counterNumber={waitingOrder?.counterNumber}
        />
      </div>

      {/* Category Tabs & Quick Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sticky top-16 sm:top-20 z-20 bg-[#FAF6EE]/95 backdrop-blur-md py-3 -mx-4 px-4 sm:mx-0 sm:px-0">
        {/* Category Filter Buttons in Gradient Red */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const count =
              cat.label === 'All'
                ? menuItems.length
                : menuItems.filter((m) => m.category === cat.label).length;

            const isActive = selectedCategory === cat.label;

            return (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-xs ${
                  isActive
                    ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:text-red-700 hover:bg-red-50 border border-gray-200'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                    isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dosa, rice, burger..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-red-600 shadow-2xs placeholder:text-gray-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Food Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-gray-200 space-y-2">
          <UtensilsCrossed className="w-8 h-8 text-gray-400 mx-auto" />
          <h3 className="font-bold text-gray-700 text-sm">No food items found</h3>
          <p className="text-xs text-gray-500">
            No items matched "{searchQuery}". Try searching for another item or clear filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-2 text-xs font-bold text-red-700 underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item, index) => (
            <FoodCard key={item.id} item={item} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};
