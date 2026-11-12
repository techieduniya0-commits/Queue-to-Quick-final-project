/**
 * Checkout & Payment Modal
 * Gradient red theme, final order summary, campus payment method selection,
 * and creates digital receipt with unique order number.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { PaymentMethod } from '../types/index.ts';
import {
  X,
  CreditCard,
  QrCode,
  Banknote,
  ShieldAlert,
  CheckCircle,
  Loader2,
  Lock,
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  specialInstructions?: string;
  onOrderCreated?: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  specialInstructions,
  onOrderCreated,
}) => {
  const { cart, cartTotal, currentStudent, placeOrder } = useCanteen();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleConfirmPay = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const order = placeOrder(paymentMethod, specialInstructions);
      setIsProcessing(false);
      onClose();
      if (onOrderCreated) {
        onOrderCreated(order.id);
      }
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-red-900/10 flex flex-col max-h-[90vh]">
        {/* Modal Header in Gradient Red */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-red-800 via-red-700 to-rose-700 text-white flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg leading-tight">Order Checkout</h2>
              <span className="text-xs text-white/80">
                Saptagiri NPS University Canteen
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prototype Disclaimer Bar */}
        <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-200/80 flex items-center gap-2 text-xs text-amber-900">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            <strong>Verified Campus Payment:</strong> Secure contactless student dining order.
          </span>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Student Identification */}
          <div className="p-3.5 rounded-2xl bg-[#FAF6EE] border border-red-900/10 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-red-800 uppercase tracking-wider block">
                Billing Student
              </span>
              <span className="text-sm font-bold text-[#1A1A1A]">
                {currentStudent?.name || 'Aditya Sharma'}
              </span>
              <span className="text-xs text-gray-500 font-mono block">
                SRN: {currentStudent?.srn || 'SNPSU2024CS089'}
              </span>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">
              Verified Student
            </span>
          </div>

          {/* Itemized Summary Preview */}
          <div>
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Order Items ({cart.length})
            </h3>
            <div className="space-y-2 border border-gray-100 rounded-2xl p-3 bg-gray-50/50 max-h-36 overflow-y-auto">
              {cart.map((ci) => (
                <div
                  key={ci.menuItem.id}
                  className="flex items-center justify-between text-xs py-1 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-red-700">{ci.quantity}x</span>
                    <span className="font-medium text-gray-800">{ci.menuItem.name}</span>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-gray-700">
                    ₹{ci.menuItem.price * ci.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          {specialInstructions && (
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs">
              <span className="font-bold text-gray-600 block">Kitchen Instructions:</span>
              <span className="text-gray-800 italic">"{specialInstructions}"</span>
            </div>
          )}

          {/* Select Payment Method */}
          <div>
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Select Payment Method
            </h3>
            <div className="space-y-2">
              {/* UPI Option */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'UPI' || paymentMethod === 'UPI Demo'
                    ? 'border-red-600 bg-rose-50/60 ring-1 ring-red-600'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={paymentMethod === 'UPI' || paymentMethod === 'UPI Demo'}
                    onChange={() => setPaymentMethod('UPI')}
                    className="accent-red-600 w-4 h-4"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                      <QrCode className="w-4 h-4 text-red-700" />
                      <span>UPI (GPay / PhonePe / Paytm / QR)</span>
                    </div>
                    <span className="text-[11px] text-gray-500">
                      Instant QR & UPI payment authorization
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-red-100 text-red-800 px-2 py-0.5 rounded">
                  Fastest
                </span>
              </label>

              {/* Campus ID Card Balance */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'Campus Card'
                    ? 'border-red-600 bg-rose-50/60 ring-1 ring-red-600'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Campus Card"
                    checked={paymentMethod === 'Campus Card'}
                    onChange={() => setPaymentMethod('Campus Card')}
                    className="accent-red-600 w-4 h-4"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-red-700" />
                      <span>Saptagiri Campus Smart Card</span>
                    </div>
                    <span className="text-[11px] text-gray-500">
                      Balance: ₹{currentStudent?.campusCardBalance ?? 450}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                  Student Card
                </span>
              </label>

              {/* Cash at Counter */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'Cash at Counter' || paymentMethod === 'Cash at Counter Demo'
                    ? 'border-red-600 bg-rose-50/60 ring-1 ring-red-600'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash at Counter"
                    checked={paymentMethod === 'Cash at Counter' || paymentMethod === 'Cash at Counter Demo'}
                    onChange={() => setPaymentMethod('Cash at Counter')}
                    className="accent-red-600 w-4 h-4"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                      <Banknote className="w-4 h-4 text-red-700" />
                      <span>Cash at Counter</span>
                    </div>
                    <span className="text-[11px] text-gray-500">
                      Pay cash when collecting order at Counter
                    </span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Pricing Calculation */}
          <div className="p-4 rounded-2xl bg-gray-50 space-y-2 text-xs">
            <div className="flex items-center justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">₹{cartTotal}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>Campus Subsidized GST</span>
              <span className="font-mono tabular-nums text-emerald-700 font-semibold">₹0 (Included)</span>
            </div>
            <div className="pt-2 border-t border-gray-200 flex items-center justify-between font-bold text-sm text-red-700">
              <span>Total Payable</span>
              <span className="font-mono tabular-nums text-base">₹{cartTotal}</span>
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-5 sm:p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={isProcessing}
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-bold hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isProcessing || cartTotal === 0}
            onClick={handleConfirmPay}
            className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white font-bold text-sm hover:from-red-800 hover:to-rose-700 transition-all shadow-md flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing Order & Creating Receipt...</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 text-amber-300" />
                <span>Confirm & Pay ₹{cartTotal}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
