/**
 * Student Profile View
 * Gradient red theme, displays student SRN, university department, smart card balance,
 * instant card top-up, and account sign-out/switch options.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  UNIVERSITY_NAME,
  CANTEEN_LOCATION,
  SAMPLE_STUDENT,
  SAMPLE_BARCODES,
} from '../data/menuData.ts';
import {
  User,
  CreditCard,
  Building,
  Mail,
  Phone,
  PlusCircle,
  LogOut,
  ShieldCheck,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';

export const StudentProfileView: React.FC = () => {
  const {
    currentStudent,
    firebaseUser,
    signInWithGoogle,
    authLoading,
    signInStudent,
    signOutStudent,
    orders,
    setCurrentTab,
    setViewMode,
    floatingFoodsEnabled,
    setFloatingFoodsEnabled,
    receiptValidityMinutes,
  } = useCanteen();
  const [topUpSuccess, setTopUpSuccess] = useState(false);

  if (!currentStudent) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl border border-red-900/10 space-y-4">
        <h2 className="font-display font-bold text-lg text-gray-800">No student signed in</h2>
        <p className="text-xs text-gray-500">Sign in to manage your campus orders and balance.</p>
        <button
          onClick={() => signInStudent(SAMPLE_STUDENT)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white font-bold text-xs"
        >
          Sign In as {SAMPLE_STUDENT.name}
        </button>
      </div>
    );
  }

  const studentOrders = orders.filter((o) => o.studentName === currentStudent.name);
  const completedOrders = studentOrders.filter((o) => o.status === 'Collected');

  const handleDemoTopUp = (amount: number) => {
    const updated = {
      ...currentStudent,
      campusCardBalance: (currentStudent.campusCardBalance || 0) + amount,
    };
    signInStudent(updated);
    setTopUpSuccess(true);
    setTimeout(() => setTopUpSuccess(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Profile Header Card in Gradient Red */}
      <div className="bg-white rounded-3xl border border-red-900/10 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-red-800 via-red-700 to-rose-700 p-6 text-white flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-4">
            {currentStudent.avatarUrl ? (
              <img
                src={currentStudent.avatarUrl}
                alt={currentStudent.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border border-white/30 shadow-sm"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-2xl border border-white/20">
                {currentStudent.name.charAt(0)}
              </div>
            )}
            <div>
              <span className="text-[10px] font-bold tracking-widest text-amber-200 uppercase block">
                {UNIVERSITY_NAME}
              </span>
              <h1 className="font-display font-bold text-xl sm:text-2xl text-white">
                {currentStudent.name}
              </h1>
              <span className="font-mono text-xs text-amber-200">
                SRN: {currentStudent.srn}
                {firebaseUser ? ' · Google Verified' : ''}
              </span>
            </div>
          </div>

          <button
            onClick={signOutStudent}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            title="Sign out of student account"
          >
            <LogOut className="w-4 h-4 text-rose-200" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>

        {/* Smart Card Balance Strip */}
        <div className="p-6 bg-[#FAF6EE] border-b border-red-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white flex items-center justify-center shadow-xs">
              <CreditCard className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="text-xs text-gray-500 font-medium block">
                Saptagiri Campus Smart Card Balance
              </span>
              <span className="font-mono tabular-nums text-2xl font-black text-red-700">
                ₹{currentStudent.campusCardBalance}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleDemoTopUp(100)}
              className="px-3.5 py-2 rounded-xl bg-white text-red-700 border border-red-700/20 font-bold text-xs hover:bg-rose-50 flex items-center gap-1.5 transition-all shadow-2xs"
            >
              <PlusCircle className="w-3.5 h-3.5 text-red-600" />
              <span>+₹100</span>
            </button>
            <button
              onClick={() => handleDemoTopUp(250)}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-rose-600 text-white font-bold text-xs hover:from-red-800 hover:to-rose-700 flex items-center gap-1.5 transition-all shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5 text-amber-300" />
              <span>+₹250</span>
            </button>
          </div>
        </div>

        {topUpSuccess && (
          <div className="px-6 py-2.5 bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-700" />
            <span>Card balance topped up successfully!</span>
          </div>
        )}

        {/* Student Details Grid */}
        <div className="p-6 space-y-4 text-xs">
          <h3 className="font-bold text-gray-700 uppercase tracking-wider text-[11px]">
            Academic & Contact Record
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-0.5">
              <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                <Building className="w-3.5 h-3.5 text-red-700" />
                <span>Department / Branch</span>
              </div>
              <span className="font-semibold text-gray-900 block truncate">
                {currentStudent.department}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-0.5">
              <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                <Mail className="w-3.5 h-3.5 text-red-700" />
                <span>University Email</span>
              </div>
              <span className="font-semibold text-gray-900 block truncate font-mono">
                {currentStudent.email}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-0.5">
              <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                <Phone className="w-3.5 h-3.5 text-red-700" />
                <span>Registered Mobile</span>
              </div>
              <span className="font-semibold text-gray-900 block font-mono">
                {currentStudent.phone}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-0.5">
              <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-red-700" />
                <span>Canteen Stats</span>
              </div>
              <span className="font-semibold text-gray-900 block">
                {studentOrders.length} orders placed · {completedOrders.length} collected
              </span>
            </div>
          </div>

          {currentStudent.hostelBlock && (
            <div className="p-3.5 rounded-2xl bg-rose-50/40 border border-red-900/10 text-xs">
              <span className="font-bold text-red-800 block">Campus Residence:</span>
              <span className="text-gray-700">{currentStudent.hostelBlock}</span>
            </div>
          )}
        </div>
      </div>

      {/* Google Account Sync Card */}
      {!firebaseUser && (
        <div className="bg-white rounded-3xl border border-red-900/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <h3 className="font-display font-bold text-sm text-red-800">
              Connect Google Account
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Sign in with Google to save your student profile and order history in Cloud Firestore.
            </p>
          </div>
          <button
            type="button"
            onClick={() => signInWithGoogle()}
            disabled={authLoading}
            className="px-4 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            {authLoading ? 'Connecting...' : 'Sign in with Google'}
          </button>
        </div>
      )}

      {/* Switch Student Account Presets */}
      <div className="bg-white rounded-3xl border border-red-900/10 p-6 space-y-3 shadow-xs">
        <h3 className="font-display font-bold text-sm text-red-800 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Quick Student Account Switcher</span>
        </h3>
        <p className="text-xs text-gray-500">
          Switch to any registered campus student profile:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SAMPLE_BARCODES.map((s) => (
            <button
              key={s.srn}
              onClick={() => {
                signInStudent({
                  name: s.name,
                  srn: s.srn,
                  department: `B.Tech ${s.dept}`,
                  email: `${s.srn.toLowerCase()}@saptagiri.edu.in`,
                  phone: '+91 98765 00000',
                  campusCardBalance: 380,
                  hostelBlock: 'Saptagiri University Campus',
                });
                setCurrentTab('menu');
              }}
              className={`p-2.5 rounded-xl border text-left transition-all text-xs ${
                currentStudent.srn === s.srn
                  ? 'border-red-600 bg-rose-50 text-red-800 font-bold'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="font-bold truncate">{s.name}</div>
              <div className="text-[10px] text-gray-400 font-mono">{s.srn}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Dedicated Space: Display Preferences & Canteen Staff Portal */}
      <div className="bg-white rounded-3xl border border-red-900/10 p-6 space-y-4 shadow-xs">
        <h3 className="font-display font-bold text-sm text-red-800">
          Canteen Display & System Settings
        </h3>

        {/* Floating Food Toggle */}
        <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
          <div>
            <span className="font-bold text-xs text-gray-800 block">
              Floating Food Characters
            </span>
            <span className="text-[11px] text-gray-500">
              Animated burger, dosa, and samosa screensaver characters
            </span>
          </div>

          <button
            onClick={() => setFloatingFoodsEnabled(!floatingFoodsEnabled)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              floatingFoodsEnabled
                ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-xs'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            {floatingFoodsEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Canteen Staff Display Link */}
        <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex items-center justify-between">
          <div>
            <span className="font-bold text-xs text-amber-950 block">
              Canteen Kitchen Display
            </span>
            <span className="text-[11px] text-amber-800">
              Counter 1 & 2 Kanban order management for staff
            </span>
          </div>

          <button
            onClick={() => setViewMode('staff')}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black text-xs font-black shadow-xs"
          >
            Open Display
          </button>
        </div>
      </div>

      {/* Canteen Information & Hours */}
      <div className="bg-white rounded-3xl border border-red-900/10 p-6 text-xs text-gray-600 space-y-2">
        <div className="flex items-center gap-2 font-bold text-red-800 text-sm">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span>Canteen Service Information</span>
        </div>
        <p>
          <strong>Operating Hours:</strong> Monday – Saturday: 7:30 AM – 8:30 PM (Break: 3:30 PM – 4:00 PM).
        </p>
        <p>
          <strong>Counter Pickup:</strong> Orders are prepared in the kitchen and called out at Counter 1 & Counter 2.
        </p>
        <p>
          <strong>Receipt Validity:</strong> Active receipts remain valid for pickup for 15 minutes before expiring with automated card refunds.
        </p>
      </div>
    </div>
  );
};

