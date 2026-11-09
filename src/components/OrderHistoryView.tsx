/**
 * Order History Component
 * Gradient red theme, displays past completed, expired, and simulated refunded orders
 * with timestamps, item breakdown, and 1-click reorder support.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  History,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Receipt,
  Calendar,
} from 'lucide-react';

export const OrderHistoryView: React.FC = () => {
  const { orders, currentStudent, setActiveOrderId, reorderItems, setCurrentTab } = useCanteen();
  const [filter, setFilter] = useState<'all' | 'collected' | 'expired'>('all');

  // Completed or historical orders for the current student
  const pastOrders = orders.filter(
    (o) =>
      o.studentName === currentStudent?.name &&
      (o.status === 'Collected' || o.status === 'Expired' || o.status === 'Refund simulated')
  );

  const filteredOrders = pastOrders.filter((o) => {
    if (filter === 'collected') return o.status === 'Collected';
    if (filter === 'expired') return o.status === 'Expired' || o.status === 'Refund simulated';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-red-900/10">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-red-800">
            Order History
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            Review past canteen meals, digital receipts, and simulated refund records.
          </p>
        </div>

        {/* Filter Pills in Gradient Red */}
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-red-900/10 shadow-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All Past ({pastOrders.length})
          </button>
          <button
            onClick={() => setFilter('collected')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              filter === 'collected'
                ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Collected
          </button>
          <button
            onClick={() => setFilter('expired')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              filter === 'expired'
                ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Expired / Refunded
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="p-8 sm:p-12 text-center bg-white rounded-3xl border border-red-900/10 space-y-3">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-red-400 mx-auto">
            <History className="w-8 h-8 opacity-40" />
          </div>
          <h2 className="font-display font-bold text-base text-gray-800">
            No order history found
          </h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Your completed and expired meals will be archived here for easy reference and re-ordering.
          </p>
          <button
            onClick={() => setCurrentTab('menu')}
            className="mt-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white font-bold text-xs hover:from-red-800 hover:to-rose-700 transition-all shadow-md"
          >
            Browse Today's Menu
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const isCollected = order.status === 'Collected';
            const isExpired = order.status === 'Expired' || order.status === 'Refund simulated';

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-5 shadow-xs hover:border-red-400/40 transition-all space-y-4"
              >
                {/* Top Details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 border border-red-200 flex items-center justify-center font-mono font-bold text-sm text-red-700">
                      {order.pickupCode}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-base text-gray-900">
                          Order #{order.orderNumber}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                            isCollected
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {isCollected ? (
                            <>
                              <CheckCircle className="w-3 h-3" />
                              <span>Collected</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-3 h-3" />
                              <span>Expired · Simulated Refund</span>
                            </>
                          )}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {new Date(order.createdAt).toLocaleDateString([], {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        <span>·</span>
                        <span>
                          {new Date(order.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <span>·</span>
                        <span className="font-semibold text-gray-700">{order.paymentMethod}</span>
                      </div>
                    </div>
                  </div>

                  {/* Total & Action Buttons */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className="font-mono tabular-nums font-bold text-lg text-red-700">
                      ₹{order.total}
                    </span>

                    <button
                      onClick={() => setActiveOrderId(order.id)}
                      className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:text-red-700 hover:bg-rose-50 transition-colors"
                      title="View Receipt"
                    >
                      <Receipt className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => reorderItems(order)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white text-xs font-bold hover:from-red-800 hover:to-rose-700 transition-colors flex items-center gap-1.5 shadow-xs"
                      title="Add these items to cart"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-amber-300" />
                      <span>Reorder</span>
                    </button>
                  </div>
                </div>

                {/* Items chips */}
                <div className="flex flex-wrap items-center gap-2">
                  {order.items.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 bg-rose-50/50 px-3 py-1 rounded-xl text-xs text-gray-800 border border-red-900/5"
                    >
                      <span className="font-bold text-red-700">{it.quantity}x</span>
                      <span>{it.name}</span>
                      <span className="font-mono text-gray-500 text-[11px]">
                        (₹{it.price * it.quantity})
                      </span>
                    </div>
                  ))}
                </div>

                {/* Refund Note if Expired */}
                {isExpired && (
                  <div className="p-3 rounded-xl bg-rose-50/80 border border-rose-200 text-xs text-rose-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Simulated Refund Recorded:</span>{' '}
                      Receipt expired prior to counter collection. Simulated refund of ₹{order.total} credited back to student balance.
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
