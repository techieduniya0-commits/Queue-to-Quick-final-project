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
import { DemoControlCenter } from './components/DemoControlCenter.tsx';
import { UNIVERSITY_NAME, CANTEEN_LOGO_PATH, APP_TITLE } from './data/menuData.ts';
import { ShieldCheck, Sparkles, Heart } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    viewMode,
    currentStudent,
    currentTab,
    floatingFoodsEnabled,
    activeOrder,
    setActiveOrderId,
    burstOrder,
    clearFoodBurst,
  } = useCanteen();

  // If in Canteen Staff Display Mode, render dedicated full-screen display
  if (viewMode === 'staff') {
    return <StaffDisplay />;
  }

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
        {!currentStudent ? (
          <StudentSignIn />
        ) : (
          <>
            {currentTab === 'menu' && <StudentMenu />}
            {currentTab === 'my-orders' && <StudentOrders />}
            {currentTab === 'order-history' && <OrderHistoryView />}
            {currentTab === 'profile' && <StudentProfileView />}
          </>
        )}
      </main>

      {/* Cart Drawer & Mobile Sticky Bar & Mobile Bottom Nav */}
      {currentStudent && (
        <>
          <CartDrawer />
          <StickyCartBar />
          <MobileNavigation />
        </>
      )}

      {/* Digital Receipt Modal (when an active receipt is selected) */}
      <DigitalReceiptModal
        order={activeOrder}
        onClose={() => setActiveOrderId(null)}
      />

      {/* Dedicated Prototype & Staff Demo Control Center */}
      <DemoControlCenter />

      {/* Global Minimalist Footer */}
      <footer className="relative z-10 border-t border-red-900/10 bg-white/70 backdrop-blur-xs py-6 px-4 text-center text-xs text-gray-500">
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

          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
            <span>Campus Canteen Prototype Demo · Food Court Block B</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <CanteenProvider>
      <AppContent />
    </CanteenProvider>
  );
}
