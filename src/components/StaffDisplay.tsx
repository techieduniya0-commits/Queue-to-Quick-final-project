/**
 * Canteen Staff Kitchen & Counter Display
 * Gradient red / dark crimson theme, engineered for large counter screens / wall monitors
 * with high contrast, readable typography from a distance, 3-column Kanban workflow,
 * live expiry countdowns, and instant student sync.
 */
import React, { useState, useEffect } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { Order, OrderStatus } from '../types/index.ts';
import {
  CANTEEN_LOGO_PATH,
  UNIVERSITY_NAME,
  CANTEEN_LOCATION,
} from '../data/menuData.ts';
import {
  Clock,
  Check,
  Play,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  PlusCircle,
  Volume2,
  VolumeX,
} from 'lucide-react';

export const StaffDisplay: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    setViewMode,
    receiptValidityMinutes,
    setReceiptValidityMinutes,
    resetDemoData,
    placeOrder,
    currentStaff,
    signOutStaff,
  } = useCanteen();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [recentlyReadyId, setRecentlyReadyId] = useState<string | null>(null);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter active kitchen orders
  const newPaidOrders = orders.filter((o) => o.status === 'Paid');
  const preparingOrders = orders.filter((o) => o.status === 'Preparing');
  const readyOrders = orders.filter((o) => o.status === 'Ready for pickup');
  const collectedToday = orders.filter((o) => o.status === 'Collected').length;

  const handleAction = (order: Order, nextStatus: OrderStatus) => {
    if (nextStatus === 'Ready for pickup') {
      setRecentlyReadyId(order.id);
      setTimeout(() => setRecentlyReadyId(null), 3000);

      // Soft audio chime
      if (soundEnabled && typeof AudioContext !== 'undefined') {
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, ctx.currentTime);
          osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
          osc.start();
          osc.stop(ctx.currentTime + 0.5);
        } catch {}
      }
    }
    updateOrderStatus(order.id, nextStatus);
  };

  const handleQuickAddOrder = () => {
    placeOrder('Cash at Counter', 'Counter walk-in express order');
  };

  const handleStaffSignOut = () => {
    signOutStaff();
    setViewMode('staff-login');
  };

  return (
    <div className="min-h-screen bg-[#140608] text-[#FAF6EE] flex flex-col font-sans select-none">
      {/* Staff Display Top Nav Bar in Gradient Red */}
      <header className="bg-gradient-to-r from-red-950 via-red-900 to-rose-950 border-b border-red-800/40 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        {/* Left: Exact University Crest & Canteen Counter info */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#001D4A] p-1 border-2 border-amber-300/40 shadow-sm flex items-center justify-center shrink-0">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Crest"
              className="w-full h-full object-contain"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-black text-xl sm:text-2xl text-white tracking-wide">
                CANTEEN KITCHEN DISPLAY
              </h1>
              <span className="bg-amber-400 text-black text-[11px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                {currentStaff?.counter || 'Counter 1 & 2'}
              </span>
            </div>
            <p className="text-xs text-rose-200/80 font-medium">
              {currentStaff ? (
                <span>
                  Logged in as <strong className="text-white">{currentStaff.name}</strong> ({currentStaff.role})
                </span>
              ) : (
                <span>{UNIVERSITY_NAME} · {CANTEEN_LOCATION}</span>
              )}
            </p>
          </div>
        </div>

        {/* Center: Live Large Display Clock */}
        <div className="hidden lg:flex items-center gap-6 bg-black/40 px-6 py-2 rounded-2xl border border-white/10 font-mono">
          <div className="text-right">
            <span className="text-[10px] text-amber-300 font-bold uppercase tracking-widest block">
              CAMPUS LOCAL TIME
            </span>
            <span className="text-2xl font-black text-white tabular-nums tracking-widest">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          </div>

          <div className="h-8 w-px bg-white/15" />

          <div>
            <span className="text-[10px] text-amber-300 font-bold uppercase tracking-widest block">
              COLLECTED TODAY
            </span>
            <span className="text-2xl font-black text-amber-300 tabular-nums">
              {collectedToday} <span className="text-xs font-normal text-white/60">orders</span>
            </span>
          </div>
        </div>

        {/* Right: Controls & Portal Switchers */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Quick Sound Chime Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            title={soundEnabled ? 'Chime sound enabled' : 'Chime muted'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-300" /> : <VolumeX className="w-5 h-5 text-white/50" />}
          </button>

          {/* Quick Walk-in Order Button */}
          <button
            onClick={handleQuickAddOrder}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-rose-200 text-xs font-bold transition-colors"
            title="Create counter walk-in order"
          >
            <PlusCircle className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Add Walk-in Order</span>
          </button>

          {/* Refresh Orders */}
          <button
            onClick={resetDemoData}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
            title="Sync latest order queue"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh Queue</span>
          </button>

          {/* Staff Sign Out */}
          <button
            onClick={handleStaffSignOut}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-700/50 text-white text-xs font-bold transition-colors"
            title="Log out of Staff Portal"
          >
            <span>Staff Logout</span>
          </button>

          {/* Switch Back to Student Experience */}
          <button
            onClick={() => setViewMode('student')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black font-black text-xs sm:text-sm shadow-md transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Student App</span>
          </button>
        </div>
      </header>

      {/* Main Kanban Columns for Large Screen View */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto w-full">
        {/* Column 1: New / Paid Orders */}
        <div className="flex flex-col bg-[#1C0A0D] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="p-4 bg-gradient-to-r from-blue-950 to-indigo-950 border-b border-blue-900/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-400" />
              <h2 className="font-display font-bold text-base sm:text-lg text-white">
                1. New / Paid Orders
              </h2>
            </div>
            <span className="font-mono text-sm font-black px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-300 border border-blue-400/30">
              {newPaidOrders.length}
            </span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {newPaidOrders.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-center text-xs text-white/40">
                No new orders waiting to be prepared.
              </div>
            ) : (
              newPaidOrders.map((order) => (
                <StaffOrderCard
                  key={order.id}
                  order={order}
                  nextActionLabel="Start Preparing"
                  nextStatus="Preparing"
                  onAction={() => handleAction(order, 'Preparing')}
                  actionButtonClass="bg-blue-600 hover:bg-blue-500 text-white font-bold"
                  actionIcon={<Play className="w-4 h-4 fill-current" />}
                />
              ))
            )}
          </div>
        </div>

        {/* Column 2: In Kitchen / Preparing */}
        <div className="flex flex-col bg-[#1C0A0D] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="p-4 bg-gradient-to-r from-amber-950 to-orange-950 border-b border-amber-900/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400 animate-pulse" />
              <h2 className="font-display font-bold text-base sm:text-lg text-white">
                2. Cooking / Preparing
              </h2>
            </div>
            <span className="font-mono text-sm font-black px-2.5 py-0.5 rounded-full bg-amber-500/30 text-amber-300 border border-amber-400/30">
              {preparingOrders.length}
            </span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {preparingOrders.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-center text-xs text-white/40">
                Kitchen is all caught up!
              </div>
            ) : (
              preparingOrders.map((order) => (
                <StaffOrderCard
                  key={order.id}
                  order={order}
                  nextActionLabel="Mark Ready for Pickup"
                  nextStatus="Ready for pickup"
                  onAction={() => handleAction(order, 'Ready for pickup')}
                  actionButtonClass="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-black"
                  actionIcon={<Sparkles className="w-4 h-4 fill-current" />}
                />
              ))
            )}
          </div>
        </div>

        {/* Column 3: Ready for Counter Pickup */}
        <div className="flex flex-col bg-[#1C0A0D] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="p-4 bg-gradient-to-r from-red-950 via-rose-950 to-red-950 border-b border-red-900/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-bounce" />
              <h2 className="font-display font-bold text-base sm:text-lg text-white">
                3. Ready at Counter
              </h2>
            </div>
            <span className="font-mono text-sm font-black px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400/30">
              {readyOrders.length}
            </span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {readyOrders.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-center text-xs text-white/40">
                No orders waiting at pickup counter.
              </div>
            ) : (
              readyOrders.map((order) => (
                <StaffOrderCard
                  key={order.id}
                  order={order}
                  isHighlighted={recentlyReadyId === order.id}
                  nextActionLabel="Mark Collected & Done"
                  nextStatus="Collected"
                  onAction={() => handleAction(order, 'Collected')}
                  actionButtonClass="bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                  actionIcon={<Check className="w-5 h-5 stroke-[3]" />}
                />
              ))
            )}
          </div>
        </div>
      </main>

      {/* Staff Screen Footer */}
      <footer className="p-4 bg-black/60 border-t border-white/10 text-xs text-white/60 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-bold text-white">Active Kitchen Terminal · {CANTEEN_LOCATION}</span>
          <span>·</span>
          <span>Receipt Validity: <strong>{receiptValidityMinutes} mins</strong></span>
        </div>

        <div className="text-[11px] text-white/50">
          Order updates broadcast live across all student terminals and mobile devices.
        </div>
      </footer>
    </div>
  );
};

interface StaffOrderCardProps {
  order: Order;
  nextActionLabel: string;
  nextStatus: OrderStatus;
  onAction: () => void;
  actionButtonClass: string;
  actionIcon: React.ReactNode;
  isHighlighted?: boolean;
}

const StaffOrderCard: React.FC<StaffOrderCardProps> = ({
  order,
  nextActionLabel,
  onAction,
  actionButtonClass,
  actionIcon,
  isHighlighted,
}) => {
  const [remSeconds, setRemSeconds] = useState(
    Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setRemSeconds(Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000)));
    }, 1000);
    return () => clearInterval(timer);
  }, [order.expiresAt]);

  const remMin = Math.floor(remSeconds / 60);
  const remSec = remSeconds % 60;
  const isExpiringSoon = remSeconds < 180;

  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 border transition-all duration-300 ${
        isHighlighted
          ? 'bg-amber-950/90 border-amber-400 ring-4 ring-amber-400/50 scale-[1.02] shadow-2xl'
          : order.status === 'Ready for pickup'
          ? 'bg-[#2A0E13] border-rose-500/50 hover:border-rose-400 shadow-md'
          : 'bg-[#200B0F] border-white/10 hover:border-white/20'
      }`}
    >
      {/* Top Bar: Large Pickup Code & Order # */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-black/60 border border-amber-400/60 flex flex-col items-center justify-center">
            <span className="text-[9px] uppercase font-bold text-amber-400 tracking-wider">
              PICKUP
            </span>
            <span className="font-mono text-2xl sm:text-3xl font-black text-amber-300 tracking-wider">
              {order.pickupCode}
            </span>
          </div>

          <div>
            <span className="font-display font-bold text-base text-white block">
              Order #{order.orderNumber}
            </span>
            <span className="text-xs text-white/70 truncate block max-w-[140px]">
              {order.studentName}
            </span>
            <span className="text-[10px] text-rose-300 font-mono">
              {order.srn}
            </span>
          </div>
        </div>

        {/* Time remaining countdown */}
        <div className="text-right">
          <div
            className={`flex items-center gap-1 font-mono text-xs tabular-nums font-bold px-2.5 py-1 rounded-lg ${
              isExpiringSoon
                ? 'bg-rose-500/30 text-rose-300 border border-rose-500/50 animate-pulse'
                : 'bg-black/40 text-rose-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {String(remMin).padStart(2, '0')}:{String(remSec).padStart(2, '0')}
            </span>
          </div>
          <span className="text-[10px] text-white/50 block mt-1">
            Placed {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Ordered Items List */}
      <div className="py-3 space-y-2 border-b border-white/10">
        {order.items.map((it, idx) => (
          <div key={idx} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-black text-base text-amber-400 w-7 h-7 rounded-lg bg-black/40 flex items-center justify-center">
                {it.quantity}
              </span>
              <span className="font-bold text-white text-base leading-tight">
                {it.name}
              </span>
            </div>
          </div>
        ))}

        {order.specialInstructions && (
          <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-xs text-amber-200">
            <strong className="text-amber-300">Kitchen Note:</strong> {order.specialInstructions}
          </div>
        )}
      </div>

      {/* Staff Action Button */}
      <div className="pt-3 flex items-center justify-between gap-3">
        <span className="text-xs text-white/60">
          Assigned: <strong className="text-white">{order.counterNumber}</strong>
        </span>

        <button
          onClick={onAction}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] ${actionButtonClass}`}
        >
          {actionIcon}
          <span>{nextActionLabel}</span>
        </button>
      </div>
    </div>
  );
};
