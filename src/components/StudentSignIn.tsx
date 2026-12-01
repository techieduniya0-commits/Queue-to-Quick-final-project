/**
 * Student Sign-In Screen
 * Gradient red theme, manual SRN entry, ID card barcode scanner,
 * Google sign-in, and 1-click registered student access.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  CANTEEN_LOGO_PATH,
  UNIVERSITY_NAME,
  APP_TITLE,
  SAMPLE_STUDENT,
  SAMPLE_BARCODES,
} from '../data/menuData.ts';
import { StudentProfile } from '../types/index.ts';
import {
  ScanLine,
  UserCheck,
  CreditCard,
  Camera,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  RefreshCw,
  Loader2,
} from 'lucide-react';

export const StudentSignIn: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const {
    signInStudent,
    signInWithGoogle,
    authLoading,
    authError,
    clearAuthError,
    setCurrentTab,
    setViewMode,
  } = useCanteen();

  const [activeMode, setActiveMode] = useState<'manual' | 'scanner'>('manual');
  const [manualSrn, setManualSrn] = useState('');
  const [manualName, setManualName] = useState('');
  const [manualDept, setManualDept] = useState('Computer Science & Engineering');

  // Barcode scanner simulation states
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<string | null>(null);

  const handleContinueWithSample = () => {
    signInStudent(SAMPLE_STUDENT);
    if (onComplete) onComplete();
    setCurrentTab('menu');
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualSrn.trim()) return;

    const student: StudentProfile = {
      name: manualName.trim() || 'Student Scholar',
      srn: manualSrn.trim().toUpperCase(),
      department: manualDept,
      email: `${manualSrn.trim().toLowerCase()}@saptagiri.edu.in`,
      phone: '+91 98000 00000',
      campusCardBalance: 350,
      hostelBlock: 'Campus Hostel',
    };

    signInStudent(student);
    if (onComplete) onComplete();
    setCurrentTab('menu');
  };

  const triggerSimulatedScan = (sample: (typeof SAMPLE_BARCODES)[0]) => {
    setIsScanning(true);
    setScannedResult(null);

    setTimeout(() => {
      setIsScanning(false);
      setScannedResult(sample.srn);

      const student: StudentProfile = {
        name: sample.name,
        srn: sample.srn,
        department: `B.Tech ${sample.dept}`,
        email: `${sample.srn.toLowerCase()}@saptagiri.edu.in`,
        phone: '+91 98765 00000',
        campusCardBalance: 400,
        hostelBlock: 'Saptagiri University Campus',
      };

      setTimeout(() => {
        signInStudent(student);
        if (onComplete) onComplete();
        setCurrentTab('menu');
      }, 700);
    }, 1200);
  };

  const handleGoogleSignIn = async () => {
    clearAuthError();
    const ok = await signInWithGoogle();
    if (ok && onComplete) {
      onComplete();
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8 px-4 sm:px-6 relative z-10">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-red-900/10 overflow-hidden">
        {/* Header Hero Area in Gradient Red */}
        <div className="bg-gradient-to-br from-red-800 via-red-700 to-rose-700 p-6 sm:p-8 text-center text-white relative shadow-inner">
          {/* Exact Logo */}
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-[#001D4A] p-1.5 shadow-xl border-2 border-amber-300/40 flex items-center justify-center">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Crest"
              className="w-full h-full object-contain"
            />
          </div>

          <span className="text-xs uppercase tracking-widest text-amber-200 font-bold">
            {UNIVERSITY_NAME}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1 text-white">
            {APP_TITLE}
          </h1>
          <p className="text-xs sm:text-sm text-white/85 mt-1 max-w-sm mx-auto">
            Order delicious food fast, skip long canteen queues, and track live counter pickup.
          </p>

          {/* Security Pill */}
          <div className="mt-4 inline-flex items-center gap-1.5 bg-black/20 backdrop-blur-md px-3.5 py-1 rounded-full text-[11px] text-amber-200 border border-white/15">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>Student Canteen Portal · Contactless Order & Pickup</span>
          </div>
        </div>

        {/* Quick Student Fast-Track */}
        <div className="p-6 bg-[#FAF6EE] border-b border-red-900/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-red-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Quick Student Access</span>
            </span>
          </div>

          <button
            onClick={handleContinueWithSample}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white hover:from-red-800 hover:to-rose-700 transition-all shadow-md group"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold text-sm">
                AS
              </div>
              <div>
                <div className="font-bold text-sm flex items-center gap-2">
                  <span>Sign In as {SAMPLE_STUDENT.name}</span>
                </div>
                <div className="text-xs text-white/80 font-mono">
                  SRN: {SAMPLE_STUDENT.srn} · {SAMPLE_STUDENT.department.split('(')[0]}
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-amber-300 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Tab Selection: Manual SRN vs Barcode Scan */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center p-1 bg-gray-100 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setActiveMode('manual')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                activeMode === 'manual'
                  ? 'bg-white text-red-700 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Enter SRN Manually</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMode('scanner')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                activeMode === 'scanner'
                  ? 'bg-white text-red-700 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ScanLine className="w-3.5 h-3.5 text-red-600" />
              <span>Scan ID Card Barcode</span>
            </button>
          </div>

          {/* Mode 1: Manual SRN Form */}
          {activeMode === 'manual' && (
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Student Registration Number (SRN) <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={manualSrn}
                  onChange={(e) => setManualSrn(e.target.value)}
                  placeholder="e.g. SNPSU2024CS089"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 text-sm uppercase font-mono tracking-wider"
                />
                <span className="text-[11px] text-gray-400 mt-1 block">
                  Find your SRN printed below your photo on your Saptagiri student ID card.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Student Full Name (Optional)
                </label>
                <input
                  type="text"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder="e.g. Aditya Sharma"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Department
                </label>
                <select
                  value={manualDept}
                  onChange={(e) => setManualDept(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 text-sm bg-white"
                >
                  <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                  <option value="Electronics & Communication">Electronics & Communication</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Biotechnology">Biotechnology</option>
                  <option value="Information Science">Information Science</option>
                  <option value="Management Studies">Management Studies</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={!manualSrn.trim()}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white font-bold text-sm hover:from-red-800 hover:to-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>Sign In with SRN</span>
              </button>
            </form>
          )}

          {/* Mode 2: ID Barcode Scanner */}
          {activeMode === 'scanner' && (
            <div className="space-y-4">
              <div className="relative w-full h-48 bg-slate-950 rounded-2xl overflow-hidden border border-gray-700 flex flex-col items-center justify-center text-white p-4">
                <div className="absolute inset-4 pointer-events-none border-2 border-dashed border-red-400/40 rounded-xl" />

                {isScanning && (
                  <div className="absolute inset-x-0 h-1 bg-red-500 shadow-[0_0_15px_#EF4444] animate-bounce" />
                )}

                {isScanning ? (
                  <div className="text-center space-y-2 z-10">
                    <RefreshCw className="w-7 h-7 text-amber-400 animate-spin mx-auto" />
                    <p className="text-xs font-mono tracking-wide text-amber-200">
                      Reading ID card optical barcode...
                    </p>
                  </div>
                ) : scannedResult ? (
                  <div className="text-center space-y-1 z-10 text-emerald-400">
                    <Check className="w-8 h-8 mx-auto" />
                    <p className="text-xs font-bold">Barcode Recognized!</p>
                    <p className="text-sm font-mono text-white">{scannedResult}</p>
                  </div>
                ) : (
                  <div className="text-center space-y-2 z-10 px-4">
                    <Camera className="w-8 h-8 text-white/60 mx-auto" />
                    <p className="text-xs text-white/80 font-medium">
                      Position your University ID Card barcode inside the frame
                    </p>
                  </div>
                )}
              </div>

              <div>
                <span className="text-xs font-bold text-gray-700 block mb-2">
                  Select University ID Card to scan:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_BARCODES.map((item) => (
                    <button
                      key={item.srn}
                      type="button"
                      disabled={isScanning}
                      onClick={() => triggerSimulatedScan(item)}
                      className="p-2.5 rounded-xl border border-gray-200 hover:border-red-600 bg-white hover:bg-red-50/50 text-left transition-all"
                    >
                      <div className="text-xs font-bold text-red-700 truncate">{item.name}</div>
                      <div className="text-[10px] font-mono text-gray-500">{item.srn}</div>
                      <div className="text-[10px] text-amber-600 font-semibold">{item.dept}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-semibold block">Need to type manually instead?</span>
                  <button
                    type="button"
                    onClick={() => setActiveMode('manual')}
                    className="text-red-700 underline font-bold hover:text-red-800"
                  >
                    Switch to manual SRN entry →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Real Firebase Google Account Sign-In */}
          <div className="mt-6 pt-5 border-t border-gray-200 space-y-3">
            {authError && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{authError}</span>
              </div>
            )}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={authLoading}
              className="w-full py-2.5 px-4 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-xs font-semibold flex items-center justify-center gap-3 transition-colors shadow-2xs disabled:opacity-60"
            >
              {authLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-red-700" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span>{authLoading ? 'Signing in with Google...' : 'Continue with Google Account'}</span>
            </button>
          </div>
        </div>

        {/* Footer: Links to Landing Page & Canteen Staff Login */}
        <div className="p-4 bg-[#FAF6EE] border-t border-red-900/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <button
            type="button"
            onClick={() => setViewMode('landing')}
            className="text-xs text-gray-600 hover:text-red-800 font-semibold transition-colors"
          >
            ← Back to Landing Page
          </button>
          <button
            type="button"
            onClick={() => setViewMode('staff-login')}
            className="text-xs text-red-700 hover:text-red-900 font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Staff Kitchen Portal →</span>
          </button>
        </div>
      </div>
    </div>
  );
};

