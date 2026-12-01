/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Queue to Quick · Saptagiri NPS University Canteen
 * Contactless food ordering, live kitchen tracking, digital receipts,
 * and high-contrast staff display.
 */
import React from 'react';
import { CanteenProvider, useCanteen } from './context/CanteenContext.tsx';
import { Header } from './components/Header.tsx';
import { StudentSignIn } from './components/StudentSignIn.tsx';
import { StaffSignIn } from './components/StaffSignIn.tsx';
import { NotFoundView } from './components/NotFoundView.tsx';
import { StudentMenu } from './components/StudentMenu.tsx';
import { StudentOrders } from './components/StudentOrders.tsx';
import { OrderHistoryView } from './components/OrderHistoryView.tsx';
import { StudentProfileView } from './components/StudentProfileView.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { StickyCartBar } from './components/StickyCartBar.tsx';
import { MobileNavigation } from './components/MobileNavigation.tsx';
import { DigitalReceiptModal } from './components/DigitalReceiptModal.tsx';
import { StaffDisplay } from './components/StaffDisplay.tsx';
import { FloatingFoodCharacters } from './components/FloatingFoodCharacters.tsx';
import { FoodBurstCelebration } from './components/FoodBurstCelebration.tsx';
import { LandingPage } from './components/LandingPage.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { UNIVERSITY_NAME, CANTEEN_LOGO_PATH, APP_TITLE } from './data/menuData.ts';
import { ShieldCheck, MonitorPlay, Compass } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    viewMode,
    setViewMode,
    currentStudent,
    currentStaff,
    currentTab,
    setCurrentTab,
    floatingFoodsEnabled,
    activeOrder,
    setActiveOrderId,
    burstOrder,
    clearFoodBurst,
  } = useCanteen();

  // 0. Scroll-Animated Landing Page with Google Authentication
  if (viewMode === 'landing') {
    return <LandingPage />;
  }

  // 1. Dedicated 404 Error Page
  if (viewMode === '404') {
    return <NotFoundView />;
  }

  // 2. Dedicated Staff Login Portal
  if (viewMode === 'staff-login') {
    return <StaffSignIn />;
  }

  // 3. Dedicated Staff Kitchen & Counter Display
  if (viewMode === 'staff') {
    if (!currentStaff) {
      return <StaffSignIn />;
    }
    return <StaffDisplay />;
  }

  // 4. Dedicated Student Login Portal
  if (viewMode === 'student-login' || !currentStudent) {
    return (
      <div className="min-h-screen bg-[#FAF6EE] text-[#1A1A1A] relative flex flex-col font-sans">
        <FloatingFoodCharacters enabled={floatingFoodsEnabled} />
        <StudentSignIn />
      </div>
    );
  }

  // 5. Authenticated Student Ordering App
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1A1A1A] relative flex flex-col font-sans">
      {/* Explosive Food Burst Celebration when Order is Placed */}
      <FoodBurstCelebration order={burstOrder} onComplete={clearFoodBurst} />

      {/* Floating Decorative Food Screensaver Characters */}
      <FloatingFoodCharacters enabled={floatingFoodsEnabled} />

      {/* Main App Header */}
      <Header />

      {/* Student Viewport Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10 pb-28 md:pb-12">
        {currentTab === 'menu' && <StudentMenu />}
        {currentTab === 'my-orders' && <StudentOrders />}
        {currentTab === 'order-history' && <OrderHistoryView />}
        {currentTab === 'profile' && <StudentProfileView />}
      </main>

      {/* Cart Drawer & Mobile Sticky Bar & Mobile Bottom Nav */}
      <CartDrawer />
      <StickyCartBar />
      <MobileNavigation />

      {/* Digital Receipt Modal (only opens when explicitly triggered or on active order click) */}
      <DigitalReceiptModal
        order={activeOrder}
        onClose={() => setActiveOrderId(null)}
      />

      {/* Global Minimalist Clean University Footer */}
      <footer className="relative z-10 border-t border-red-900/10 bg-white/80 backdrop-blur-xs py-6 px-4 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="University Crest"
              className="w-5 h-5 object-contain"
            />
            <span className="font-semibold text-gray-800">
              {APP_TITLE} · {UNIVERSITY_NAME}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <button
              onClick={() => setViewMode('landing')}
              className="hover:text-red-700 transition-colors"
            >
              Landing Page
            </button>
            <span className="text-gray-300">·</span>
            <button
              onClick={() => {
                setViewMode('student');
                setCurrentTab('menu');
              }}
              className="hover:text-red-700 transition-colors"
            >
              Student Menu
            </button>
            <span className="text-gray-300">·</span>
            <button
              onClick={() => setViewMode('staff')}
              className="hover:text-red-700 transition-colors flex items-center gap-1"
            >
              <MonitorPlay className="w-3.5 h-3.5 text-red-600" />
              <span>Staff Kitchen Portal</span>
            </button>
            <span className="text-gray-300">·</span>
            <button
              onClick={() => setViewMode('404')}
              className="hover:text-red-700 transition-colors flex items-center gap-1"
            >
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              <span>404 Page</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
            <span>Official Campus Canteen System · Food Court Block C</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <CanteenProvider>
        <AppContent />
      </CanteenProvider>
    </ErrorBoundary>
  );
}
