/**
 * Queue to Quick · Scroll-Animated Landing Page with Firebase Google Authentication
 * Compositor-only scroll parallax, dual-track scrubbed menu parade, scroll-linked workflow spine,
 * asymmetric campus proof bento, and real Firebase Google Sign-In.
 */
import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { useCanteen } from '../context/CanteenContext.tsx';
import {
  APP_TITLE,
  UNIVERSITY_NAME,
  CANTEEN_LOGO_PATH,
  CANTEEN_LOCATION,
  INITIAL_MENU_ITEMS,
} from '../data/menuData.ts';
import { FoodBattleArena } from './FoodBattleArena.tsx';
import {
  ArrowRight,
  Clock,
  Receipt,
  CheckCircle2,
  Loader2,
  AlertCircle,
  LogOut,
  UtensilsCrossed,
} from 'lucide-react';

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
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
);

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Sign in once with your Google account',
    description:
      'Authenticate in one tap with Google to link your Saptagiri student profile, smart card balance, and order history across every device.',
    detail: 'Verified Firebase session · Instant profile sync',
  },
  {
    number: '02',
    title: 'Order ahead before the lecture bell rings',
    description:
      'Pick freshly prepared South Indian meals, crispy snacks, or chilled drinks. Pay via UPI or Campus Card and watch the mini food fight while the kitchen cooks.',
    detail: 'Average prep time 5–8 minutes · Live kitchen sync',
  },
  {
    number: '03',
    title: 'Walk straight to Counter 1 or Counter 2',
    description:
      'When your status turns ready, flash your digital pickup code at the assigned counter. Every receipt holds your meal fresh for 15 minutes with automatic expiry protection.',
    detail: 'Zero queue waiting · Direct counter handoff',
  },
];

const CAMPUS_METRICS = [
  { value: '5–8 min', label: 'Average kitchen preparation window' },
  { value: '15 min', label: 'Digital receipt hold guarantee' },
  { value: '2', label: 'Dedicated pickup counters in Block C' },
  { value: '10', label: 'Pure-veg dishes cooked fresh daily' },
];

export const LandingPage: React.FC = () => {
  const {
    firebaseUser,
    currentStudent,
    authLoading,
    authError,
    clearAuthError,
    signInWithGoogle,
    signOutStudent,
    setViewMode,
    setCurrentTab,
  } = useCanteen();

  const shouldReduceMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const paradeRef = useRef<HTMLElement>(null);
  const workflowRef = useRef<HTMLElement>(null);
  const finaleRef = useRef<HTMLElement>(null);

  // Global scroll progress bar
  const { scrollYProgress: globalProgress } = useScroll();
  const smoothGlobalProgress = useSpring(globalProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Hero multi-layer scroll parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroDosaY = useTransform(heroScroll, [0, 1], [0, shouldReduceMotion ? 0 : -95]);
  const heroDosaRotate = useTransform(heroScroll, [0, 1], [-8, shouldReduceMotion ? -8 : 14]);
  const heroBurgerY = useTransform(heroScroll, [0, 1], [0, shouldReduceMotion ? 0 : 75]);
  const heroBurgerRotate = useTransform(heroScroll, [0, 1], [7, shouldReduceMotion ? 7 : -16]);
  const heroBiryaniY = useTransform(heroScroll, [0, 1], [0, shouldReduceMotion ? 0 : -65]);
  const heroBiryaniX = useTransform(heroScroll, [0, 1], [0, shouldReduceMotion ? 0 : 32]);
  const heroSamosaY = useTransform(heroScroll, [0, 1], [0, shouldReduceMotion ? 0 : 90]);
  const heroSamosaRotate = useTransform(heroScroll, [0, 1], [-5, shouldReduceMotion ? -5 : 22]);
  const heroTicketY = useTransform(heroScroll, [0, 1], [0, shouldReduceMotion ? 0 : -45]);

  // Dual-track horizontal scroll-scrubbed menu parade
  const { scrollYProgress: paradeScroll } = useScroll({
    target: paradeRef,
    offset: ['start end', 'end start'],
  });
  const smoothParade = useSpring(paradeScroll, { stiffness: 100, damping: 24 });
  const topTrackX = useTransform(
    smoothParade,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['6%', '-24%']
  );
  const bottomTrackX = useTransform(
    smoothParade,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['-20%', '8%']
  );

  // Workflow scroll progress spine
  const { scrollYProgress: workflowScroll } = useScroll({
    target: workflowRef,
    offset: ['start 0.7', 'end 0.55'],
  });
  const smoothWorkflowSpine = useSpring(workflowScroll, { stiffness: 120, damping: 24 });
  const stickyFoodRotate = useTransform(
    smoothWorkflowSpine,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-10, 12]
  );
  const stickyFoodScale = useTransform(
    smoothWorkflowSpine,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [0.92, 1.06, 0.98]
  );

  // Finale scroll-zoom & edge cutouts gliding inward
  const { scrollYProgress: finaleScroll } = useScroll({
    target: finaleRef,
    offset: ['start end', 'center center'],
  });
  const finaleScale = useTransform(
    finaleScroll,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.92, 1]
  );
  const finaleLeftX = useTransform(
    finaleScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-70, 0]
  );
  const finaleRightX = useTransform(
    finaleScroll,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [70, 0]
  );

  const topRowItems = INITIAL_MENU_ITEMS.slice(0, 5);
  const bottomRowItems = INITIAL_MENU_ITEMS.slice(5, 10);

  const handlePrimaryAuthAction = async () => {
    clearAuthError();
    if (firebaseUser) {
      setViewMode('student');
      setCurrentTab('menu');
      return;
    }
    await signInWithGoogle();
  };

  const handleEnterMenu = () => {
    setViewMode('student');
    setCurrentTab('menu');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#FAF6EE] text-[#1A1A1A] font-sans overflow-x-clip selection:bg-red-700 selection:text-white"
    >
      {/* Top Bar: Strict 3-Zone Contract + Scroll Progress Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-red-900/10">
        <motion.div
          style={{ scaleX: smoothGlobalProgress, transformOrigin: '0% 50%' }}
          className="h-[3px] w-full bg-gradient-to-r from-red-800 via-red-600 to-amber-500 will-change-transform"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 sm:gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-lg"
          >
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Crest"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg bg-[#001D4A] p-0.5 object-contain shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-red-900 whitespace-nowrap shrink-0">
              {APP_TITLE}
            </span>
          </button>

          {/* Zone 2: 4 Concise Single-Line Text Nav Links */}
          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1A1A1A]/75"
          >
            <button
              type="button"
              onClick={() => scrollToSection('menu-showcase')}
              className="hover:text-red-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Menu Showcase
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-red-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('live-kitchen')}
              className="hover:text-red-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Live Kitchen
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('campus-proof')}
              className="hover:text-red-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Campus Proof
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryAuthAction}
              disabled={authLoading}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-red-800 hover:bg-red-900 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
            >
              {authLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : firebaseUser ? (
                <ArrowRight className="w-4 h-4 text-amber-300" />
              ) : (
                <GoogleMark className="w-4 h-4 bg-white rounded-full p-0.5 shrink-0" />
              )}
              <span className="sm:hidden">{firebaseUser ? 'Menu' : 'Sign in'}</span>
              <span className="hidden sm:inline">
                {firebaseUser ? 'Open Menu' : 'Sign in with Google'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Section 1: Hero Proposition with Multi-Layer Scroll Parallax */}
      <section
        ref={heroRef}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Hero Left Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            {/* Clean Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-red-900/75">
              <span>{UNIVERSITY_NAME}</span>
              <span aria-hidden="true">·</span>
              <span>{CANTEEN_LOCATION}</span>
              <span aria-hidden="true">·</span>
              <span>100% Pure Veg</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-[#1A1A1A] leading-[1.08]"
              style={{
                fontSize: 'clamp(1.95rem, 4.4vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Order ahead between lectures. Pick up hot without the queue.
            </h1>

            <p className="text-base sm:text-lg text-[#1A1A1A]/75 leading-relaxed max-w-xl">
              Browse all ten daily canteen dishes, pay with UPI or your campus smart card, track
              live preparation, and collect from Counter 1 or Counter 2 the moment your code turns
              ready.
            </p>

            {/* Authenticated Status Bar (if signed in with Google) */}
            {firebaseUser && currentStudent && (
              <div className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-white border border-red-900/12 max-w-md">
                <div className="flex items-center gap-3 min-w-0">
                  {currentStudent.avatarUrl ? (
                    <img
                      src={currentStudent.avatarUrl}
                      alt={currentStudent.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-red-900/15 shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-red-800 text-white font-bold flex items-center justify-center shrink-0">
                      {currentStudent.name.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#1A1A1A] truncate">
                      Signed in as {currentStudent.name}
                    </div>
                    <div className="text-xs text-[#1A1A1A]/60 truncate font-mono">
                      {currentStudent.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={signOutStudent}
                  className="p-2 text-xs font-semibold text-red-800 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Auth Error Feedback */}
            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm max-w-md"
              >
                <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <div className="flex-1">{authError}</div>
              </div>
            )}

            {/* Primary CTA + Secondary Quiet Links */}
            <div className="space-y-4 pt-1">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handlePrimaryAuthAction}
                  disabled={authLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3.5 rounded-2xl bg-red-800 hover:bg-red-900 text-white font-semibold text-sm sm:text-base transition-all shadow-sm active:scale-[0.99] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  {authLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : firebaseUser ? (
                    <UtensilsCrossed className="w-5 h-5 text-amber-300" />
                  ) : (
                    <GoogleMark className="w-5 h-5 bg-white rounded-full p-0.5 shrink-0" />
                  )}
                  <span>
                    {authLoading
                      ? 'Connecting to Google...'
                      : firebaseUser
                      ? 'Open Canteen Menu'
                      : 'Continue with Google'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>

                <button
                  type="button"
                  onClick={handleEnterMenu}
                  className="px-2 sm:px-4 py-2.5 sm:py-3 text-sm font-semibold text-red-900 hover:text-red-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Explore menu first
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#1A1A1A]/60">
                <button
                  type="button"
                  onClick={() => setViewMode('student-login')}
                  className="hover:text-red-800 underline underline-offset-4 transition-colors"
                >
                  Sign in with SRN or ID barcode
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setViewMode('staff-login')}
                  className="hover:text-red-800 underline underline-offset-4 transition-colors"
                >
                  Staff Kitchen Portal
                </button>
              </div>
            </div>
          </motion.div>

          {/* Hero Right Column: Kinetic Multi-Depth Scroll Stage */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-6 relative min-h-[380px] sm:min-h-[490px] lg:h-full rounded-3xl bg-gradient-to-br from-[#2B070C] via-[#4A0D16] to-[#1D0508] p-5 sm:p-8 overflow-hidden border border-red-950/20 flex flex-col justify-between"
          >
            {/* Subtle Radial Warm Light */}
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(245,158,11,0.18),transparent_62%)] pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Stage Caption */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200/90 font-medium">
              <span>Live Counter Dispatch</span>
              <span className="font-mono tabular-nums text-white/70">Block C · 07:30 – 20:30</span>
            </div>

            {/* Scroll-Linked Cutout Food Constellation */}
            <div className="relative flex-1 min-h-[210px] sm:min-h-[260px] my-3 sm:my-4">
              {/* Masala Dosa Cutout */}
              <motion.img
                src="/assets/aistudio/masala_dosa_48fb62a0_cutout.png"
                alt="Crispy Masala Dosa on banana leaf"
                referrerPolicy="no-referrer"
                style={{ y: heroDosaY, rotate: heroDosaRotate }}
                className="absolute top-1 left-1 sm:left-4 w-28 sm:w-44 h-28 sm:h-44 object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] will-change-transform pointer-events-none select-none"
              />

              {/* Burger Cutout */}
              <motion.img
                src="/assets/aistudio/burger_cutout.png"
                alt="Toasted Veggie Cheese Burger"
                referrerPolicy="no-referrer"
                style={{ y: heroBurgerY, rotate: heroBurgerRotate }}
                className="absolute top-2 right-1 sm:right-6 w-24 sm:w-40 h-24 sm:h-40 object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] will-change-transform pointer-events-none select-none"
              />

              {/* Veg Biryani Cutout */}
              <motion.img
                src="/assets/aistudio/veg_briyani_centered_c6f78914_cutout.png"
                alt="Fragrant Veg Biryani bowl"
                referrerPolicy="no-referrer"
                style={{ y: heroBiryaniY, x: heroBiryaniX }}
                className="absolute bottom-1 left-4 sm:left-16 w-28 sm:w-40 h-28 sm:h-40 object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] will-change-transform pointer-events-none select-none"
              />

              {/* Samosa Cutout */}
              <motion.img
                src="/assets/aistudio/samosa_cutout.png"
                alt="Golden Crispy Samosa"
                referrerPolicy="no-referrer"
                style={{ y: heroSamosaY, rotate: heroSamosaRotate }}
                className="absolute bottom-3 right-4 sm:right-12 w-20 sm:w-32 h-20 sm:h-32 object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] will-change-transform pointer-events-none select-none"
              />
            </div>

            {/* Scroll-Gliding Pickup Pass */}
            <motion.div
              style={{ y: heroTicketY }}
              className="relative z-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 text-white flex items-center justify-between gap-3 sm:gap-4 will-change-transform"
            >
              <div className="min-w-0">
                <div className="text-xs text-amber-300 font-semibold">Next Ready Order</div>
                <div className="font-mono tabular-nums text-base sm:text-lg font-bold tracking-tight mt-0.5 break-words">
                  #QTQ-4104 · Code C-24
                </div>
                <div className="text-xs text-white/75 mt-0.5 leading-snug">
                  1 Burger, 2 Samosas · Counter 2
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono tabular-nums text-lg sm:text-xl font-extrabold text-amber-300">
                  6 min
                </div>
                <div className="text-[11px] text-white/70">Prep window</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Strip Below Hero Split */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 pt-8 border-t border-red-900/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {CAMPUS_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-red-900 tracking-tight">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Section 2: Dual-Track Scroll-Scrubbed Menu Parade */}
      <section
        id="menu-showcase"
        ref={paradeRef}
        className="py-16 sm:py-24 border-y border-red-900/10 bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2 max-w-xl"
          >
            <p className="text-xs font-semibold text-red-800 tracking-wide">
              Daily Canteen Lineup · Scroll to explore
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A]"
              style={{ textWrap: 'balance' }}
            >
              Ten campus favorites cooked fresh to order
            </h2>
          </motion.div>

          <button
            type="button"
            onClick={handleEnterMenu}
            className="inline-flex items-center gap-2 text-sm font-semibold text-red-800 hover:text-red-950 hover:underline underline-offset-4 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>View full interactive menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Opposing Horizontal Parallax Tracks */}
        <div className="space-y-5">
          {/* Track 1: Glides Left on Scroll */}
          <motion.div
            style={{ x: topTrackX }}
            className="flex items-stretch gap-5 px-4 sm:px-8 w-max will-change-transform"
          >
            {[...topRowItems, ...topRowItems].map((item, idx) => (
              <button
                key={`top-${item.id}-${idx}`}
                type="button"
                onClick={handleEnterMenu}
                className="group w-64 sm:w-72 shrink-0 text-left rounded-2xl bg-[#FAF6EE] hover:bg-white border border-red-900/10 hover:border-red-700/35 p-4 transition-all duration-200 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
              >
                <div className="w-20 h-20 shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-display font-bold text-base text-[#1A1A1A] truncate group-hover:text-red-800 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#1A1A1A]/60">
                    {item.category} · {item.prepTimeMinutes} min
                  </div>
                  <div className="font-mono tabular-nums text-sm font-bold text-red-800">
                    ₹{item.price}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Track 2: Glides Right on Scroll */}
          <motion.div
            style={{ x: bottomTrackX }}
            className="flex items-stretch gap-5 px-4 sm:px-8 w-max will-change-transform"
          >
            {[...bottomRowItems, ...bottomRowItems].map((item, idx) => (
              <button
                key={`bot-${item.id}-${idx}`}
                type="button"
                onClick={handleEnterMenu}
                className="group w-64 sm:w-72 shrink-0 text-left rounded-2xl bg-[#FAF6EE] hover:bg-white border border-red-900/10 hover:border-red-700/35 p-4 transition-all duration-200 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
              >
                <div className="w-20 h-20 shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-display font-bold text-base text-[#1A1A1A] truncate group-hover:text-red-800 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#1A1A1A]/60">
                    {item.category} · {item.prepTimeMinutes} min
                  </div>
                  <div className="font-mono tabular-nums text-sm font-bold text-red-800">
                    ₹{item.price}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3: Scroll-Driven 3-Step Workflow + Sticky Interactive Stage */}
      <section
        id="how-it-works"
        ref={workflowRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-2 mb-12 sm:mb-16"
        >
          <p className="text-xs font-semibold text-red-800 tracking-wide">
            From classroom to hot plate
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A]"
            style={{ textWrap: 'balance' }}
          >
            Three quick steps that cut lunch break waiting time in half
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Vertical Scroll Progress Spine + Numbered Steps */}
          <div className="lg:col-span-6 relative pl-6 sm:pl-9 space-y-6 sm:space-y-8 min-w-0">
            {/* Background track rail */}
            <div
              className="absolute left-2 top-2 bottom-2 w-[3px] bg-red-900/10 rounded-full"
              aria-hidden="true"
            />
            {/* Scroll-filling active crimson spine */}
            <motion.div
              style={{ scaleY: smoothWorkflowSpine, transformOrigin: '50% 0%' }}
              className="absolute left-2 top-2 bottom-2 w-[3px] bg-gradient-to-b from-red-800 via-red-600 to-amber-500 rounded-full will-change-transform"
              aria-hidden="true"
            />

            {WORKFLOW_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-2xl bg-white border border-red-900/10 p-5 sm:p-7 space-y-2.5 sm:space-y-3"
              >
                <div className="flex items-baseline gap-2.5 sm:gap-3">
                  <span className="font-mono tabular-nums text-sm font-bold text-red-700 shrink-0">
                    {step.number}.
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A1A1A] leading-snug">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#1A1A1A]/75 leading-relaxed">
                  {step.description}
                </p>
                <div className="pt-1 text-xs font-medium text-red-900/65 leading-snug">
                  {step.detail}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Sticky Scroll-Reacting Visual Showcase */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="rounded-3xl bg-[#22070B] text-white p-5 sm:p-7 border border-red-950/20 space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-300 font-medium">
                <span>While the kitchen cooks</span>
                <span className="font-mono tabular-nums text-white/70">Live preview</span>
              </div>

              <div className="flex items-center justify-center py-1 overflow-hidden">
                <motion.div
                  style={{ rotate: stickyFoodRotate, scale: stickyFoodScale }}
                  className="flex items-center justify-center gap-2 sm:gap-4 will-change-transform"
                >
                  <img
                    src="/assets/aistudio/idli-sticker-2_315a56e2_cutout.png"
                    alt="Steamed Idli with sambar"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 sm:w-24 sm:h-24 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                  />
                  <img
                    src="/assets/aistudio/noodles_5c3d1e2e_cutout.png"
                    alt="Vegetable Hakka Noodles"
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 sm:w-28 sm:h-28 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                  />
                  <img
                    src="/assets/aistudio/juice_2ad47cf9_cutout.png"
                    alt="Chilled Watermelon Juice"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 sm:w-20 sm:h-20 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                  />
                </motion.div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                  Order waiting period duel built right in
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Watch transparent food cutouts spar with spoon and fork right above the menu while
                  your meal finishes cooking — switch matchups in one tap.
                </p>
              </div>

              {/* Embedded Live Cutout Fight Preview (Compact Stacked Mode — Always Visible on Desktop & Phone) */}
              <FoodBattleArena compact orderNumber="QTQ-4104" counterNumber="Counter 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Asymmetric Bento Capabilities & Campus Proof */}
      <section
        id="live-kitchen"
        className="py-20 sm:py-24 bg-white border-y border-red-900/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-2"
          >
            <p className="text-xs font-semibold text-red-800 tracking-wide">
              Built for busy campus schedules
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A]"
              style={{ textWrap: 'balance' }}
            >
              Synchronized student orders and counter fulfillment
            </h2>
          </motion.div>

          {/* Asymmetric Bento Grid (7 + 5, then 5 + 7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1 (7 cols): Digital Receipt + Expiry Protection */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-3xl bg-[#FAF6EE] border border-red-900/10 p-5 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-red-900/70">
                  <Receipt className="w-4 h-4 text-red-700 shrink-0" />
                  <span>Digital Pickup Pass · 15-minute freshness window</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                  Verified pickup codes with live countdowns
                </h3>
                <p className="text-sm sm:text-base text-[#1A1A1A]/75 leading-relaxed max-w-lg">
                  Every paid order generates a unique counter code synced directly to the kitchen
                  screen. If a class runs late and your 15-minute window expires, refund protection
                  marks the receipt automatically.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-red-900/10">
                <div className="min-w-0">
                  <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-red-900">100%</div>
                  <div className="text-[11px] sm:text-xs text-[#1A1A1A]/65 leading-snug">Paperless receipts</div>
                </div>
                <div className="min-w-0">
                  <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-red-900">15m</div>
                  <div className="text-[11px] sm:text-xs text-[#1A1A1A]/65 leading-snug">Guaranteed hold</div>
                </div>
                <div className="min-w-0">
                  <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-red-900">2x</div>
                  <div className="text-[11px] sm:text-xs text-[#1A1A1A]/65 leading-snug">Faster counter handoff</div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 (5 cols): Staff Kitchen Terminal */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-3xl bg-[#22070B] text-white p-5 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                  <Clock className="w-4 h-4" />
                  <span>Counter 1 & Counter 2 Kanban</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Dedicated Staff Kitchen Display
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Chefs and counter staff advance incoming tickets from Paid to Preparing to Ready
                  for Pickup with a single tap, alerting students immediately.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewMode('staff-login')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors self-start"
              >
                <span>Open Staff Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Card 3 (5 cols): Google Account Sync */}
            <motion.div
              id="campus-proof"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-3xl bg-[#FAF6EE] border border-red-900/10 p-5 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-red-900/70">
                  <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0" />
                  <span>Firebase Auth · Cloud Firestore</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                  Your balance and past orders follow you everywhere
                </h3>
                <p className="text-sm text-[#1A1A1A]/75 leading-relaxed">
                  Sign in with Google on your laptop in the lab or on your phone walking toward
                  Block C. Your campus smart card balance and reorder history stay securely synced.
                </p>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 pt-2">
                <img
                  src="/assets/aistudio/sandwich_877fc456_cutout.png"
                  alt="Toasted Club Sandwich"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-sm"
                />
                <img
                  src="/assets/aistudio/tea_92ecb52f_cutout.png"
                  alt="Indian Cutting Chai"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-sm"
                />
                <img
                  src="/assets/aistudio/rice_1cd53d4d_cutout.png"
                  alt="Steaming Basmati Rice"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-sm"
                />
              </div>
            </motion.div>

            {/* Card 4 (7 cols): Attributable Campus Testimonials */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-3xl bg-white border border-red-900/10 p-5 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-6">
                <blockquote className="space-y-2">
                  <p className="text-base sm:text-lg font-medium text-[#1A1A1A] leading-relaxed">
                    “We used to spend half our 30-minute break standing at Counter 1 waiting for
                    dosa tokens. Now I order from the lab at 12:25, walk down at 12:31, and grab my
                    plate immediately.”
                  </p>
                  <footer className="text-xs text-[#1A1A1A]/65">
                    Riya Nair · 6th Sem Computer Science, Saptagiri NPS University
                  </footer>
                </blockquote>

                <div className="border-t border-red-900/10 pt-5">
                  <blockquote className="space-y-2">
                    <p className="text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed">
                      “Having separate Counter 1 and Counter 2 queues on the kitchen display stopped
                      rush-hour crowding and let our team prep dosas and snacks in parallel.”
                    </p>
                    <footer className="text-xs text-[#1A1A1A]/65">
                      Ramesh Kumar · Head Kitchen Chef, Food Court Block C
                    </footer>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: Scroll-Zoom Finale Conversion Band */}
      <section ref={finaleRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <motion.div
          style={{ scale: finaleScale }}
          className="relative rounded-3xl bg-gradient-to-br from-[#2B070C] via-[#7F1D1D] to-[#2B070C] text-white px-5 py-12 sm:px-12 sm:py-20 text-center overflow-hidden border border-red-950/20 will-change-transform"
        >
          {/* Left & Right Scroll-Gliding Cutouts */}
          <motion.img
            src="/assets/aistudio/burger_cutout.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            style={{ x: finaleLeftX }}
            className="hidden md:block absolute -left-4 top-8 w-32 lg:w-40 h-32 lg:h-40 object-contain opacity-90 drop-shadow-2xl will-change-transform pointer-events-none select-none"
          />
          <motion.img
            src="/assets/aistudio/masala_dosa_48fb62a0_cutout.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            style={{ x: finaleRightX }}
            className="hidden md:block absolute -right-4 bottom-8 w-36 lg:w-44 h-36 lg:h-44 object-contain opacity-90 drop-shadow-2xl will-change-transform pointer-events-none select-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <p className="text-xs font-semibold text-amber-300 tracking-wide leading-relaxed">
              {UNIVERSITY_NAME} · {CANTEEN_LOCATION}
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Skip the canteen line today
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg mx-auto">
              Sign in with Google to sync your student profile and place your next meal order in
              seconds.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handlePrimaryAuthAction}
                disabled={authLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#1A1A1A] font-bold text-sm sm:text-base transition-colors shadow-lg disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-red-950"
              >
                {authLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : firebaseUser ? (
                  <UtensilsCrossed className="w-5 h-5" />
                ) : (
                  <GoogleMark className="w-5 h-5 bg-white rounded-full p-0.5 shrink-0" />
                )}
                <span>
                  {firebaseUser ? 'Go to Canteen Menu' : 'Continue with Google'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setViewMode('staff-login')}
                className="px-4 py-2.5 sm:py-3 text-sm font-semibold text-white/85 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Staff Kitchen Portal
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-red-900/10 bg-white/80 py-8 px-4 sm:px-6 lg:px-8 text-xs text-[#1A1A1A]/65">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <img
              src={CANTEEN_LOGO_PATH}
              alt="Saptagiri NPS University Crest"
              referrerPolicy="no-referrer"
              className="w-5 h-5 rounded object-contain bg-[#001D4A] p-0.5 shrink-0"
            />
            <span className="font-semibold text-[#1A1A1A]">
              {APP_TITLE} · {UNIVERSITY_NAME}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-medium">
            <button
              type="button"
              onClick={handleEnterMenu}
              className="hover:text-red-800 transition-colors"
            >
              Student Menu
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setViewMode('student-login')}
              className="hover:text-red-800 transition-colors"
            >
              Student Login
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setViewMode('staff-login')}
              className="hover:text-red-800 transition-colors"
            >
              Staff Kitchen Portal
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setViewMode('404')}
              className="hover:text-red-800 transition-colors"
            >
              404 Page
            </button>
          </div>

          <div className="text-[#1A1A1A]/55 text-center sm:text-right">
            {CANTEEN_LOCATION} · Mon–Sat, 7:30 AM – 8:30 PM
          </div>
        </div>
      </footer>
    </div>
  );
};
