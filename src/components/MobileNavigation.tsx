/**
 * Mobile Bottom Navigation Bar
 * Gradient red theme, thumb-friendly navigation bar pinned to the bottom on mobile devices.
 * Features Menu, My Orders (with active badge), Order History, and Profile.
 */
import React from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import { UtensilsCrossed, Clock, History, User } from 'lucide-react';

export const MobileNavigation: React.FC = () => {
  const { currentTab, setCurrentTab, viewMode, orders, currentStudent } = useCanteen();

  if (viewMode !== 'student') return null;

  const activeOrdersCount = orders.filter(
    (o) =>
      o.studentName === currentStudent?.name &&
      (o.status === 'Paid' || o.status === 'Preparing' || o.status === 'Ready for pickup')
  ).length;

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-red-900/10 z-40 px-2 py-1 shadow-lg">
      <div className="grid grid-cols-4 items-center max-w-md mx-auto h-14">
        {/* Menu Tab */}
        <button
          onClick={() => setCurrentTab('menu')}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            currentTab === 'menu'
              ? 'text-red-700 font-bold'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">Menu</span>
        </button>

        {/* My Orders Tab */}
        <button
          onClick={() => setCurrentTab('my-orders')}
          className={`relative flex flex-col items-center justify-center py-1 transition-colors ${
            currentTab === 'my-orders'
              ? 'text-red-700 font-bold'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">My Orders</span>
          {activeOrdersCount > 0 && (
            <span className="absolute top-0.5 right-6 w-4 h-4 bg-gradient-to-r from-red-600 to-rose-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-xs">
              {activeOrdersCount}
            </span>
          )}
        </button>

        {/* Order History Tab */}
        <button
          onClick={() => setCurrentTab('order-history')}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            currentTab === 'order-history'
              ? 'text-red-700 font-bold'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <History className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">History</span>
        </button>

        {/* Profile Tab */}
        <button
          onClick={() => setCurrentTab('profile')}
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            currentTab === 'profile'
              ? 'text-red-700 font-bold'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">Profile</span>
        </button>
      </div>
    </nav>
  );
};
