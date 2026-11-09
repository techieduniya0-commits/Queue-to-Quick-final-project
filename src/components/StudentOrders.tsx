/**
 * Student Active Orders View
 * Gradient red theme, shows progress timeline: Paid → Preparing → Ready for pickup → Collected
 * Reopen receipt anytime, live countdown, and counter pickup instructions.
 */
import React from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  Clock,
  CheckCircle,
  Receipt,
  UtensilsCrossed,
  Sparkles,
  MapPin,
  ArrowRight,
} from 'lucide-react';

const STATUS_STEPS = ['Paid', 'Preparing', 'Ready for pickup', 'Collected'] as const;

export const StudentOrders: React.FC = () => {
  const { orders, currentStudent, setActiveOrderId, setCurrentTab } = useCanteen();

  // Active orders for this student
  const activeOrders = orders.filter(
    (o) =>
      o.studentName === currentStudent?.name &&
      o.status !== 'Collected' &&
      o.status !== 'Expired' &&
      o.status !== 'Refund simulated'
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-red-900/10">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-red-800">
            My Active Orders
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Track live kitchen prep, pickup codes, and counter collection.
          </p>
        </div>

        <button
          onClick={() => setCurrentTab('menu')}
          className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white text-red-700 border border-red-700/20 text-xs font-bold hover:bg-red-50 flex items-center gap-2"
        >
          <UtensilsCrossed className="w-3.5 h-3.5" />
          <span>Order More Food</span>
        </button>
      </div>

      {activeOrders.length === 0 ? (
        <div className="p-8 sm:p-12 text-center bg-white rounded-3xl border border-red-900/10 space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-red-700 mx-auto">
            <Clock className="w-8 h-8 opacity-40" />
          </div>
          <h2 className="font-display font-bold text-lg text-gray-800">
            No active orders in the kitchen
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
            All caught up! Head to the menu to grab freshly prepared dosa, veg biryani, samosas, or hot masala chai.
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setCurrentTab('menu')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white font-bold text-xs hover:from-red-800 hover:to-rose-700 transition-all shadow-md"
            >
              Browse Menu
            </button>
            <button
              onClick={() => setCurrentTab('order-history')}
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-50 transition-all"
            >
              View Order History
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {activeOrders.map((order) => {
            const currentStepIdx = STATUS_STEPS.indexOf(order.status as any);
            const isReady = order.status === 'Ready for pickup';
            const remainingSec = Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000));
            const remMin = Math.floor(remainingSec / 60);
            const remSec = remainingSec % 60;

            return (
              <div
                key={order.id}
                className={`bg-white rounded-3xl border overflow-hidden shadow-sm transition-all ${
                  isReady
                    ? 'border-amber-400 ring-2 ring-amber-400/40 shadow-lg'
                    : 'border-red-900/15'
                }`}
              >
                {/* Order Top Banner in Gradient Red */}
                <div
                  className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isReady
                      ? 'bg-amber-400 text-black'
                      : 'bg-gradient-to-r from-red-800 via-red-700 to-rose-700 text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex flex-col items-center justify-center">
                      <span className="text-[9px] uppercase font-bold tracking-tight opacity-80">
                        Code
                      </span>
                      <span className="font-mono text-base font-black leading-none">
                        {order.pickupCode}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-base sm:text-lg">
                          Order #{order.orderNumber}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            isReady
                              ? 'bg-black text-amber-300 animate-pulse'
                              : 'bg-white/20 text-white'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <span className="text-xs opacity-85 flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-300" />
                        <span>Pickup at: <strong>{order.counterNumber}</strong></span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:self-center">
                    {/* Live validity countdown */}
                    <div
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs tabular-nums font-bold flex items-center gap-1.5 ${
                        isReady ? 'bg-black/15 text-black' : 'bg-white/15 text-white'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {String(remMin).padStart(2, '0')}:{String(remSec).padStart(2, '0')} left
                      </span>
                    </div>

                    <button
                      onClick={() => setActiveOrderId(order.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs ${
                        isReady
                          ? 'bg-black text-white hover:bg-black/80'
                          : 'bg-amber-400 text-black hover:bg-amber-300 font-extrabold'
                      }`}
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      <span>View Receipt</span>
                    </button>
                  </div>
                </div>

                {/* Ready Alert Callout */}
                {isReady && (
                  <div className="p-4 bg-amber-50 border-b border-amber-200 flex items-center gap-3 text-amber-950">
                    <Sparkles className="w-5 h-5 text-amber-600 shrink-0 animate-bounce" />
                    <div className="text-xs">
                      <span className="font-bold text-sm block">Your food is ready on the counter!</span>
                      <span>
                        Show pickup code <strong className="font-mono text-amber-900 text-sm">{order.pickupCode}</strong> to the staff at <strong>{order.counterNumber}</strong>.
                      </span>
                    </div>
                  </div>
                )}

                {/* Progress Timeline */}
                <div className="p-5 sm:p-6 border-b border-gray-100">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-4">
                    Live Kitchen Progress
                  </span>

                  <div className="relative flex items-center justify-between max-w-xl mx-auto">
                    {/* Connecting line */}
                    <div className="absolute left-4 right-4 top-4 -translate-y-1/2 h-1 bg-gray-200 -z-0" />
                    <div
                      className="absolute left-4 top-4 -translate-y-1/2 h-1 bg-gradient-to-r from-red-700 to-rose-600 -z-0 transition-all duration-500"
                      style={{
                        width: `${Math.max(0, (currentStepIdx / (STATUS_STEPS.length - 1)) * 100)}%`,
                      }}
                    />

                    {STATUS_STEPS.map((step, idx) => {
                      const isCompleted = currentStepIdx > idx;
                      const isCurrent = currentStepIdx === idx;

                      return (
                        <div key={step} className="flex flex-col items-center relative z-10">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                              isCurrent
                                ? 'bg-amber-400 text-black ring-4 ring-amber-100 scale-110 shadow-sm'
                                : isCompleted
                                ? 'bg-gradient-to-r from-red-700 to-rose-600 text-white'
                                : 'bg-gray-200 text-gray-500'
                            }`}
                          >
                            {isCompleted ? <CheckCircle className="w-4 h-4" /> : idx + 1}
                          </div>
                          <span
                            className={`text-[11px] font-semibold mt-2 whitespace-nowrap ${
                              isCurrent
                                ? 'text-red-700 font-bold'
                                : isCompleted
                                ? 'text-gray-800'
                                : 'text-gray-400'
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Ordered Items List & Summary */}
                <div className="p-5 sm:p-6 bg-[#FAF6EE]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {order.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-gray-200 text-xs shadow-2xs"
                      >
                        <img
                          src={it.image}
                          alt={it.name}
                          className="w-7 h-7 rounded-lg object-contain bg-amber-50/60 p-0.5 border border-gray-100"
                        />
                        <span className="font-bold text-red-700">{it.quantity}x</span>
                        <span className="font-medium text-gray-800">{it.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 text-xs pt-2 sm:pt-0 border-t sm:border-0 border-gray-200">
                    <span className="text-gray-500">
                      Total: <strong className="font-mono text-sm text-red-700 font-bold">₹{order.total}</strong>
                    </span>
                    <button
                      onClick={() => setActiveOrderId(order.id)}
                      className="text-red-700 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Show Receipt</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
