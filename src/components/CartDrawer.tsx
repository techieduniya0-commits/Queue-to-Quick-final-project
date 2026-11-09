/**
 * CartDrawer Component
 * Gradient red theme, slide-over drawer with itemized food cards, quantity adjusters,
 * kitchen instructions, and checkout trigger.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { CheckoutModal } from './CheckoutModal.tsx';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  MessageSquare,
  Clock,
  Sparkles,
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartTotal,
    cartCount,
    updateCartQuantity,
    removeItemFromCart,
    clearCart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    setActiveOrderId,
  } = useCanteen();

  const [instructions, setInstructions] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isCartDrawerOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 animate-in fade-in duration-200"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 max-w-full sm:max-w-md w-full bg-[#FAF6EE] shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-250 border-l border-red-900/15">
        {/* Drawer Header */}
        <div className="p-5 bg-white border-b border-red-900/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white flex items-center justify-center font-bold shadow-sm">
              <ShoppingBag className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-red-800">My Canteen Cart</h2>
              <span className="text-xs text-gray-500">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} ready for order
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-gray-400 hover:text-red-600 px-2 py-1 rounded transition-colors"
                title="Clear all items"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center text-red-700">
                <ShoppingBag className="w-8 h-8 opacity-50" />
              </div>
              <h3 className="font-display font-bold text-base text-gray-800">Your cart is empty</h3>
              <p className="text-xs text-gray-500 max-w-xs">
                Explore the menu to add freshly prepared dosas, biryani, burgers, and drinks.
              </p>
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="mt-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white font-bold text-xs hover:from-red-800 hover:to-rose-700 transition-all shadow-md"
              >
                Browse Canteen Menu
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {cart.map((ci) => (
                  <div
                    key={ci.menuItem.id}
                    className="p-3.5 rounded-2xl bg-white border border-red-900/10 shadow-xs flex items-center gap-3.5"
                  >
                    <img
                      src={ci.menuItem.image}
                      alt={ci.menuItem.name}
                      className="w-14 h-14 rounded-xl object-contain bg-amber-50/60 p-1 border border-gray-100 shrink-0 select-none drop-shadow-2xs"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-display font-bold text-sm text-[#1A1A1A] truncate">
                          {ci.menuItem.name}
                        </h4>
                        <button
                          onClick={() => removeItemFromCart(ci.menuItem.id)}
                          className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500">
                        <span className="font-mono tabular-nums">₹{ci.menuItem.price} each</span>
                        <span>·</span>
                        <span className="flex items-center gap-0.5 text-[11px]">
                          <Clock className="w-3 h-3 text-amber-500" /> {ci.menuItem.prepTimeMinutes}m
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg p-0.5">
                          <button
                            onClick={() => updateCartQuantity(ci.menuItem.id, -1)}
                            className="w-6 h-6 rounded bg-white text-red-700 hover:bg-gray-200 flex items-center justify-center font-bold text-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center font-mono font-bold text-xs text-red-700">
                            {ci.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(ci.menuItem.id, 1)}
                            className="w-6 h-6 rounded bg-red-700 text-white hover:bg-red-800 flex items-center justify-center font-bold text-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono tabular-nums font-bold text-sm text-red-700">
                          ₹{ci.menuItem.price * ci.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Special Instructions */}
              <div className="bg-white p-3.5 rounded-2xl border border-red-900/10 space-y-1.5">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-red-700" />
                  <span>Kitchen Cooking Instructions (Optional)</span>
                </label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Extra spicy, less oil, pack for takeaway..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {/* Subsidized Breakdown */}
              <div className="bg-white p-4 rounded-2xl border border-red-900/10 space-y-2 text-xs">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Item Subtotal</span>
                  <span className="font-mono tabular-nums">₹{cartTotal}</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Campus Subsidized GST</span>
                  <span className="font-mono tabular-nums text-emerald-700 font-semibold">₹0 (Zero)</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Self-Pickup Counter Fee</span>
                  <span className="font-mono tabular-nums text-emerald-700 font-semibold">FREE</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-sm font-bold text-red-700">
                  <span>To Pay</span>
                  <span className="font-mono tabular-nums text-base">₹{cartTotal}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer Buttons */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-red-900/10 space-y-2.5">
            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white font-bold text-sm hover:from-red-800 hover:to-rose-700 transition-all shadow-lg shadow-red-900/25 flex items-center justify-between group active:scale-[0.99]"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Pay & Place Order</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono tabular-nums bg-white/20 px-2 py-0.5 rounded font-bold">
                  ₹{cartTotal}
                </span>
                <ArrowRight className="w-4 h-4 text-amber-300 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="w-full py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        specialInstructions={instructions}
        onOrderCreated={(orderId) => {
          setActiveOrderId(orderId);
        }}
      />
    </>
  );
};
