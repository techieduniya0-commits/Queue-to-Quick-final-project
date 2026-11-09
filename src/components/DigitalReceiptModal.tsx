/**
 * Digital Receipt Modal & View
 * Features gradient red theme, authentic paper receipt styling with zigzag tear edges,
 * large prominent pickup code, barcode strip, live countdown with progress bar,
 * simulated refund if expired, and a 1-click "Replay Food Burst" celebration button.
 */
import React, { useState, useEffect } from 'react';
import { Order } from '../types/index.ts';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  CANTEEN_LOGO_PATH,
  UNIVERSITY_NAME,
  CANTEEN_LOCATION,
} from '../data/menuData.ts';
import {
  X,
  Clock,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  MapPin,
  Share2,
  Copy,
  Check,
  QrCode,
  Flame,
} from 'lucide-react';

interface DigitalReceiptProps {
  order: Order | null;
  onClose: () => void;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptProps> = ({ order, onClose }) => {
  const { receiptValidityMinutes, setReceiptValidityMinutes, triggerFoodBurst } = useCanteen();
  const [copied, setCopied] = useState(false);
  const [timeLeftMs, setTimeLeftMs] = useState<number>(0);

  useEffect(() => {
    if (!order) return;

    const updateTimer = () => {
      const remaining = Math.max(0, order.expiresAt - Date.now());
      setTimeLeftMs(remaining);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [order]);

  if (!order) return null;

  const totalDurationMs = (order.expiresAt - order.createdAt) || (receiptValidityMinutes * 60 * 1000);
  const progressPercent = Math.max(0, Math.min(100, (timeLeftMs / totalDurationMs) * 100));

  const minutesRemaining = Math.floor(timeLeftMs / 60000);
  const secondsRemaining = Math.floor((timeLeftMs % 60000) / 1000);
  const isExpired = order.status === 'Expired' || timeLeftMs <= 0;
  const isReady = order.status === 'Ready for pickup';
  const isCollected = order.status === 'Collected';

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(order.pickupCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-red-200/50 flex flex-col max-h-[94vh]">
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-black/25 hover:bg-black/40 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Gradient Red Brand Header */}
        <div className="bg-gradient-to-br from-red-800 via-red-700 to-rose-600 text-white p-5 sm:p-6 text-center relative overflow-hidden shadow-inner">
          {/* Subtle gold radial background */}
          <div className="absolute inset-0 bg-radial from-amber-400/15 via-transparent to-transparent pointer-events-none" />

          {/* Exact Logo */}
          <div className="w-16 h-16 mx-auto mb-2 rounded-2xl bg-[#001D4A] p-1 shadow-xl border-2 border-amber-300/50 flex items-center justify-center">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Crest"
              className="w-full h-full object-contain"
            />
          </div>

          <span className="text-[10px] font-bold tracking-widest text-amber-200 uppercase block">
            {UNIVERSITY_NAME}
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-black text-white mt-0.5 tracking-tight">
            Official Canteen Receipt
          </h2>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/80 mt-1">
            <MapPin className="w-3.5 h-3.5 text-amber-300" />
            <span>{CANTEEN_LOCATION} · {order.counterNumber}</span>
          </div>

          {/* Large Pickup Code Box */}
          <div className="mt-4 p-4 rounded-2xl bg-black/25 backdrop-blur-md border border-white/20 shadow-lg">
            <span className="text-[10px] uppercase font-bold text-amber-200 tracking-wider block">
              Pickup Code (Callout at Counter)
            </span>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="font-mono text-4xl sm:text-5xl font-black tracking-widest text-white drop-shadow select-all">
                {order.pickupCode}
              </span>
              <button
                onClick={handleCopyCode}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
                title="Copy Pickup Code"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/80" />}
              </button>
            </div>
            <div className="mt-1 text-xs font-mono text-white/85">
              Order #{order.orderNumber}
            </div>
          </div>
        </div>

        {/* Status Strip & Live Countdown Bar */}
        <div
          className={`px-5 py-3 border-y flex items-center justify-between text-xs font-bold transition-colors ${
            isReady
              ? 'bg-amber-400 text-black border-amber-500 animate-pulse'
              : isCollected
              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
              : isExpired
              ? 'bg-rose-100 text-rose-900 border-rose-300'
              : 'bg-red-50 text-red-950 border-red-200'
          }`}
        >
          <div className="flex items-center gap-1.5">
            {isReady ? (
              <>
                <Sparkles className="w-4 h-4 text-black animate-spin" />
                <span className="text-sm font-black uppercase tracking-wider">
                  Ready at {order.counterNumber}!
                </span>
              </>
            ) : isCollected ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-700" />
                <span>Collected & Verified</span>
              </>
            ) : isExpired ? (
              <>
                <AlertTriangle className="w-4 h-4 text-rose-700" />
                <span>Receipt Expired</span>
              </>
            ) : (
              <>
                <Clock className="w-4 h-4 text-red-700" />
                <span>Status: {order.status}</span>
              </>
            )}
          </div>

          {!isCollected && !isExpired && (
            <div className="flex items-center gap-1.5 bg-black/10 px-2.5 py-1 rounded-lg font-mono tabular-nums">
              <span>Time Left:</span>
              <span className="font-bold text-sm">
                {String(minutesRemaining).padStart(2, '0')}:{String(secondsRemaining).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>

        {/* Live Countdown Progress Bar */}
        {!isCollected && !isExpired && (
          <div className="w-full bg-red-100 h-1.5">
            <div
              className={`h-full transition-all duration-1000 ${
                progressPercent < 25 ? 'bg-rose-600' : 'bg-gradient-to-r from-red-600 to-amber-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Simulated Refund Banner if Expired */}
        {isExpired && (
          <div className="p-4 bg-rose-50 border-b border-rose-200 text-xs text-rose-950 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-rose-800">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Simulated Refund: Processed to Campus Smart Card</span>
            </div>
            <p className="text-[11px] text-rose-800/90 leading-relaxed">
              Order #{order.orderNumber} validity elapsed. A <strong>simulated refund of ₹{order.total}</strong> has been refunded to student {order.studentName} ({order.srn}).
            </p>
            <span className="text-[10px] text-rose-600 block italic">
              *Prototype demo only. No real banking transaction took place.
            </span>
          </div>
        )}

        {/* Replay Food Burst Action Strip */}
        <div className="px-5 py-2.5 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200/60 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-amber-900 font-semibold">
            <Flame className="w-3.5 h-3.5 text-red-600 animate-bounce" />
            <span>Ordered {order.items.length} {order.items.length === 1 ? 'dish' : 'dishes'}</span>
          </div>

          <button
            onClick={() => triggerFoodBurst(order)}
            className="flex items-center gap-1 px-3 py-1 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white text-[11px] font-bold hover:from-red-700 hover:to-rose-700 transition-all shadow-xs active:scale-95"
            title="Burst the ordered food items on screen again!"
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>Replay Food Burst 🎉</span>
          </button>
        </div>

        {/* Printable Receipt Paper Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 text-xs bg-white">
          {/* Student Info Card */}
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-amber-50/40 border border-amber-200/60">
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Student</span>
              <span className="font-bold text-gray-900 truncate block">{order.studentName}</span>
              <span className="font-mono text-gray-600 text-[11px]">{order.srn}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Order Time</span>
              <span className="font-medium text-gray-800">
                {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="text-[10px] text-gray-500 block">
                Valid until {new Date(order.expiresAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>

          {/* Itemized Food List */}
          <div>
            <div className="flex items-center justify-between pb-1.5 border-b border-dashed border-gray-300 font-bold text-gray-700">
              <span>Item</span>
              <span>Price</span>
            </div>

            <div className="divide-y divide-gray-100 py-1">
              {order.items.map((it, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={it.image}
                      alt={it.name}
                      className="w-9 h-9 rounded-lg object-contain bg-amber-50/60 p-0.5 border border-gray-200 shrink-0 select-none"
                    />
                    <div>
                      <div className="flex items-center gap-1.5 font-bold text-gray-900">
                        <span className="text-red-700 font-mono">{it.quantity}x</span>
                        <span>{it.name}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">₹{it.price} each</span>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-bold text-gray-900 text-sm">
                    ₹{it.price * it.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Special Instructions Note */}
            {order.specialInstructions && (
              <div className="mt-2 p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-[11px]">
                <span className="font-bold text-gray-700 block">Kitchen Instructions:</span>
                <span className="text-gray-900 italic">"{order.specialInstructions}"</span>
              </div>
            )}

            {/* Price Calculations */}
            <div className="pt-3 border-t-2 border-dashed border-gray-300 space-y-1">
              <div className="flex items-center justify-between text-gray-600">
                <span>Payment Mode</span>
                <span className="font-semibold">{order.paymentMethod}</span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Campus Subsidized GST</span>
                <span className="font-mono text-emerald-700 font-semibold">₹0 (Zero)</span>
              </div>
              <div className="pt-2 flex items-center justify-between font-bold text-base text-red-700">
                <span>Total Amount Paid</span>
                <span className="font-mono tabular-nums text-xl font-black">₹{order.total}</span>
              </div>
            </div>
          </div>

          {/* Barcode & Counter Scanner Code Graphic */}
          <div className="pt-2 flex flex-col items-center justify-center border-t border-gray-100">
            {/* Simulated Barcode lines */}
            <div className="h-10 w-52 flex items-center justify-between px-1 bg-white">
              {Array.from({ length: 42 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-full ${
                    i % 3 === 0
                      ? 'w-1 bg-black'
                      : i % 2 === 0
                      ? 'w-0.5 bg-black'
                      : 'w-1.5 bg-transparent'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[10px] text-gray-400 tracking-widest mt-1">
              *{order.orderNumber}-{order.pickupCode}*
            </span>
          </div>

          {/* Validity Setting Preset */}
          <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200 text-[11px]">
            <span className="font-bold text-gray-700 block mb-1">
              Prototype Receipt Timer Config:
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 5, 15, 30].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setReceiptValidityMinutes(mins)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
                    receiptValidityMinutes === mins
                      ? 'bg-red-700 text-white'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {mins} min{mins > 1 ? 's' : ''} {mins === 15 ? '(Default)' : mins === 1 ? '(Test Expire)' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center gap-2">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `Queue to Quick Pickup: ${order.pickupCode}`,
                  text: `Order #${order.orderNumber} - Pickup Code ${order.pickupCode} at ${order.counterNumber}`,
                }).catch(() => {});
              } else {
                handleCopyCode();
              }
            }}
            className="flex-1 py-2.5 px-3 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-100 flex items-center justify-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Code</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white font-bold text-xs hover:from-red-800 hover:to-rose-700 transition-all shadow-md"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
};
