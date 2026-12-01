/**
 * Main Application Header
 * Gradient red theme, exact uploaded University Canteen Logo on the left,
 * Student Navigation, Demo Staff Display Switcher, and Account Profile access.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { CANTEEN_LOGO_PATH, UNIVERSITY_NAME, APP_TITLE } from '../data/menuData.ts';
import {
  UtensilsCrossed,
  Clock,
  History,
  User,
  MonitorPlay,
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Bell,
  X,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    viewMode,
    setViewMode,
    currentTab,
    setCurrentTab,
    currentStudent,
    cartCount,
    cartTotal,
    setIsCartDrawerOpen,
    floatingFoodsEnabled,
    setFloatingFoodsEnabled,
    resetDemoData,
    notifications,
    dismissNotification,
    orders,
  } = useCanteen();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const activeOrdersCount = orders.filter(
    (o) =>
      o.studentName === currentStudent?.name &&
      (o.status === 'Paid' || o.status === 'Preparing' || o.status === 'Ready for pickup')
  ).length;

  return (
    <header className="sticky top-0 z-30 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-red-900/10 transition-colors">
      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Exact University Canteen Logo & Brand */}
        <div
          onClick={() => setViewMode('landing')}
          className="flex items-center gap-3 sm:gap-4 cursor-pointer group select-none shrink-0"
          title="Return to Landing Page"
        >
          <div className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-xl overflow-hidden shadow-sm border border-red-900/15 bg-[#001D4A] p-0.5 flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Canteen Crest"
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/aistudio/WhatsApp_Image_2026-11-07_at_16.47.37_adcabf28.jpeg';
              }}
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-lg sm:text-2xl text-red-700 tracking-tight">
                {APP_TITLE}
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-800 rounded">
                CANTEEN
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-medium text-[#1A1A1A]/70 truncate max-w-[200px] sm:max-w-xs">
              {UNIVERSITY_NAME}
            </span>
          </div>
        </div>

        {/* Center: Desktop Student Navigation Links */}
        {viewMode === 'student' && (
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-2xl border border-red-900/10 shadow-xs">
            <button
              onClick={() => setCurrentTab('menu')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'menu'
                  ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-sm'
                  : 'text-[#1A1A1A]/80 hover:text-red-700 hover:bg-red-50'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Menu</span>
            </button>

            <button
              onClick={() => setCurrentTab('my-orders')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'my-orders'
                  ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-sm'
                  : 'text-[#1A1A1A]/80 hover:text-red-700 hover:bg-red-50'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>My Orders</span>
              {activeOrdersCount > 0 && (
                <span className="w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full bg-amber-400 text-black shadow-xs animate-bounce">
                  {activeOrdersCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setCurrentTab('order-history')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'order-history'
                  ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-sm'
                  : 'text-[#1A1A1A]/80 hover:text-red-700 hover:bg-red-50'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Order History</span>
            </button>

            <button
              onClick={() => setCurrentTab('profile')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'profile'
                  ? 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-sm'
                  : 'text-[#1A1A1A]/80 hover:text-red-700 hover:bg-red-50'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
          </nav>
        )}

        {/* Right: Staff Portal link, Notifications, Cart Trigger & Profile Widget */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Canteen Staff Portal Link */}
          <button
            onClick={() => setViewMode('staff')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-red-800 border border-red-900/15 hover:border-red-600 hover:bg-red-50 text-xs font-bold transition-all shadow-2xs"
            title="Access Canteen Staff & Kitchen Display"
          >
            <MonitorPlay className="w-3.5 h-3.5 text-red-700" />
            <span className="hidden sm:inline">Staff Portal</span>
          </button>

          {/* In-App Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              className="relative p-2.5 rounded-xl text-[#1A1A1A] hover:bg-white/80 border border-transparent hover:border-red-900/10 transition-colors"
              title="Canteen Notifications"
            >
              <Bell className="w-5 h-5 text-red-700" />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-600 rounded-full ring-2 ring-[#FAF6EE] animate-pulse" />
              )}
            </button>

            {/* Notification Dropdown Panel */}
            {showNotifDropdown && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-red-900/15 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-red-700" />
                    <span className="font-bold text-sm text-red-800">Canteen Order Alerts</span>
                  </div>
                  <button
                    onClick={() => setShowNotifDropdown(false)}
                    className="text-gray-400 hover:text-gray-600 p-1 rounded-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-gray-500 text-center py-4">No recent notifications.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-2 transition-all ${
                          n.type === 'ready'
                            ? 'bg-amber-50 border-amber-300 text-amber-950 ring-1 ring-amber-400/30'
                            : n.type === 'expired'
                            ? 'bg-rose-50 border-rose-200 text-rose-900'
                            : 'bg-[#FAF6EE] border-red-900/10 text-gray-800'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 font-bold">
                            {n.type === 'ready' ? (
                              <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            ) : n.type === 'expired' ? (
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                            ) : null}
                            <span>{n.title}</span>
                          </div>
                          <p className="text-[11px] text-gray-600 leading-relaxed">{n.message}</p>
                          <span className="text-[10px] text-gray-400">
                            {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                          </span>
                        </div>
                        <button
                          onClick={() => dismissNotification(n.id)}
                          className="text-gray-400 hover:text-gray-700 p-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Cart Trigger (Desktop) */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white text-red-700 border border-red-700/20 shadow-xs hover:border-red-700 hover:bg-red-50 transition-all font-semibold text-sm"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-600 to-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span>Cart</span>
            {cartTotal > 0 && (
              <span className="font-mono tabular-nums text-xs bg-gradient-to-r from-red-700 to-rose-700 text-white px-2 py-0.5 rounded-md font-bold">
                ₹{cartTotal}
              </span>
            )}
          </button>

          {/* Student Profile Quick Button */}
          {currentStudent ? (
            <button
              onClick={() => {
                setViewMode('student');
                setCurrentTab('profile');
              }}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white hover:from-red-800 hover:to-rose-700 transition-all shadow-xs"
              title="Student Profile"
            >
              {currentStudent.avatarUrl ? (
                <img
                  src={currentStudent.avatarUrl}
                  alt={currentStudent.name}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover border border-white/30"
                />
              ) : (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/20 flex items-center justify-center font-bold text-xs uppercase text-white">
                  {currentStudent.name.charAt(0)}
                </div>
              )}
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold leading-tight truncate max-w-[110px]">
                  {currentStudent.name}
                </span>
                <span className="text-[10px] text-white/80 font-mono tabular-nums">
                  {currentStudent.srn}
                </span>
              </div>
            </button>
          ) : (
            <button
              onClick={() => {
                setViewMode('student');
                setCurrentTab('profile');
              }}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white text-xs font-semibold hover:from-red-800 hover:to-rose-700"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
