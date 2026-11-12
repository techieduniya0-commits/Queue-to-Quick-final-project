/**
 * Dedicated Canteen Staff & Kitchen Login Portal
 * Engineered for kitchen chefs and counter personnel to authenticate,
 * select their counter station, and launch the large-screen order fulfillment display.
 */
import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  CANTEEN_LOGO_PATH,
  UNIVERSITY_NAME,
  APP_TITLE,
  CANTEEN_LOCATION,
  SAMPLE_STAFF,
} from '../data/menuData.ts';
import { StaffProfile } from '../types/index.ts';
import {
  ShieldCheck,
  ChefHat,
  MonitorPlay,
  Lock,
  UserCheck,
  Building,
  KeyRound,
  ArrowRight,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

export const StaffSignIn: React.FC = () => {
  const { signInStaff, setViewMode } = useCanteen();

  const [staffId, setStaffId] = useState('SNPSU-KTC-01');
  const [name, setName] = useState('Chef Ramesh Kumar');
  const [counter, setCounter] = useState('Master Kitchen (All Stations)');
  const [role, setRole] = useState('Head Kitchen Chef');
  const [pin, setPin] = useState('1234');

  const handleSelectPreset = (staff: (typeof SAMPLE_STAFF)[0]) => {
    setStaffId(staff.staffId);
    setName(staff.name);
    setCounter(staff.counter);
    setRole(staff.role);
    setPin('1234');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffId.trim() || !name.trim()) return;

    const profile: StaffProfile = {
      staffId: staffId.trim().toUpperCase(),
      name: name.trim(),
      role,
      counter,
      shift: 'Active Shift',
    };

    signInStaff(profile);
    setViewMode('staff');
  };

  return (
    <div className="min-h-screen bg-[#140608] text-[#FAF6EE] flex items-center justify-center p-4 sm:p-6 relative">
      {/* Background radial warmth */}
      <div className="absolute inset-0 bg-radial from-red-950/40 via-transparent to-transparent pointer-events-none" />

      <div className="w-full max-w-xl bg-[#1C0A0E] rounded-3xl border border-red-800/40 shadow-2xl overflow-hidden relative z-10">
        {/* Header Hero in Gradient Red */}
        <div className="bg-gradient-to-r from-red-950 via-red-900 to-rose-950 p-6 sm:p-8 text-center text-white border-b border-red-800/40 relative shadow-inner">
          <div className="w-20 h-20 mx-auto mb-3 rounded-2xl bg-[#001D4A] p-1.5 shadow-2xl border-2 border-amber-300/40 flex items-center justify-center">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Crest"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-black text-[11px] font-black uppercase tracking-wider mb-2">
            <ChefHat className="w-3.5 h-3.5" />
            <span>Kitchen & Counter Terminal</span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
            Staff Portal Login
          </h1>
          <p className="text-xs sm:text-sm text-rose-200/80 mt-1 max-w-sm mx-auto">
            {UNIVERSITY_NAME} · {CANTEEN_LOCATION}
          </p>
        </div>

        {/* Quick Staff Credential Selectors */}
        <div className="p-6 bg-[#220B10] border-b border-red-800/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Official Staff Accounts (1-Click Login)</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {SAMPLE_STAFF.map((staff) => (
              <button
                key={staff.staffId}
                type="button"
                onClick={() => handleSelectPreset(staff)}
                className={`p-3 rounded-xl border text-left transition-all text-xs flex flex-col justify-between ${
                  staffId === staff.staffId
                    ? 'border-amber-400 bg-amber-400/10 text-white ring-1 ring-amber-400/30'
                    : 'border-white/10 hover:border-white/20 bg-white/5 text-white/80'
                }`}
              >
                <div>
                  <div className="font-bold text-sm text-amber-300 truncate">{staff.name}</div>
                  <div className="text-[10px] text-white/60 font-mono mt-0.5">{staff.staffId}</div>
                </div>
                <div className="text-[10px] text-rose-300 font-medium mt-2">
                  {staff.role}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Manual Credentials Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          <div>
            <label className="block text-xs font-bold text-rose-200 uppercase tracking-wider mb-1.5">
              Staff Employee ID
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                placeholder="e.g. SNPSU-KTC-01"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm font-mono uppercase tracking-wider"
              />
              <UserCheck className="w-4 h-4 text-white/40 absolute right-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-rose-200 uppercase tracking-wider mb-1.5">
              Staff Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chef Ramesh Kumar"
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-rose-200 uppercase tracking-wider mb-1.5">
                Assigned Counter Station
              </label>
              <select
                value={counter}
                onChange={(e) => setCounter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-xs"
              >
                <option value="Master Kitchen (All Stations)">Master Kitchen (All Stations)</option>
                <option value="Counter 1 (Meals & South Indian)">Counter 1 (Meals & Dosa)</option>
                <option value="Counter 2 (Fast Food & Drinks)">Counter 2 (Fast Food & Drinks)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-rose-200 uppercase tracking-wider mb-1.5">
                Terminal Security PIN
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  maxLength={6}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm font-mono tracking-widest"
                />
                <KeyRound className="w-4 h-4 text-white/40 absolute right-3.5 top-3" />
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 hover:from-amber-300 hover:to-orange-400 text-black font-black text-sm transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <MonitorPlay className="w-4 h-4 fill-current" />
              <span>Launch Canteen Kitchen Display</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Footer Link to Student Portal */}
        <div className="p-4 bg-black/40 border-t border-white/10 text-center">
          <button
            type="button"
            onClick={() => setViewMode('student')}
            className="text-xs text-rose-300 hover:text-white font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <GraduationCap className="w-4 h-4 text-amber-300" />
            <span>Are you a student? Switch to Student Ordering Portal →</span>
          </button>
        </div>
      </div>
    </div>
  );
};
