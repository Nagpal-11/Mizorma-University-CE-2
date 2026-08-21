import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  MapPin, 
  Play, 
  Pause, 
  Sparkles, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { RECRUITER_TESTIMONIALS } from '../data/departmentData';
import { RecruiterTestimonial, PageSection } from '../types';
import { sound } from '../utils/sound';

interface RecruiterTestimonialsCarouselProps {
  onOpenDriveModal: () => void;
  onNavigate?: (section: PageSection) => void;
}

export const RecruiterTestimonialsCarousel: React.FC<RecruiterTestimonialsCarouselProps> = ({
  onOpenDriveModal,
  onNavigate,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Partners');
  const timerRef = useRef<number | null>(null);

  const categories = [
    'All Partners',
    'Tier-1 Product',
    'Global IT & Consulting',
    'Enterprise Tech',
    'R&D / PSU',
  ];

  const filteredTestimonials: RecruiterTestimonial[] = selectedCategory === 'All Partners'
    ? RECRUITER_TESTIMONIALS
    : RECRUITER_TESTIMONIALS.filter((t) => t.companyTier === selectedCategory);

  // Keep index within bounds when category changes
  useEffect(() => {
    if (currentIndex >= filteredTestimonials.length) {
      setCurrentIndex(0);
    }
  }, [selectedCategory, filteredTestimonials.length, currentIndex]);

  // Autoplay functionality
  useEffect(() => {
    if (isPlaying && filteredTestimonials.length > 1) {
      timerRef.current = window.setInterval(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
      }, 7000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, filteredTestimonials.length]);

  const handleNext = () => {
    sound.playClick();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const handlePrev = () => {
    sound.playClick();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const handleSelect = (idx: number) => {
    sound.playClick();
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  const currentItem = filteredTestimonials[currentIndex] || RECRUITER_TESTIMONIALS[0];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <motion.section
      id="recruiter-testimonials"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="py-10 border-t border-[#E5E5E5] dark:border-[#1E293B]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#0A2647] dark:text-[#38BDF8] block mb-1 font-mono">
            ( Corporate Talent Endorsements &bull; Recruiter Verifications )
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] dark:text-[#F8FAFC] font-bold">
            What Industry Leaders Say About MZU Engineers
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-1 max-w-2xl font-sans leading-relaxed">
            Direct feedback from talent leaders, VP of Engineering, and chief scientists who regularly recruit and mentor students from our department.
          </p>
        </div>

        {/* Action button & category filter */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sound.playClick();
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E5E5] dark:border-[#1E293B] bg-white dark:bg-[#131E32] text-xs font-mono text-[#555] dark:text-[#94A3B8] hover:text-[#0A2647] dark:hover:text-[#38BDF8] transition-colors cursor-pointer shadow-2xs"
            title={isPlaying ? 'Pause Auto-slide' : 'Resume Auto-slide'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3 text-[#0A2647] dark:text-[#38BDF8]" />
                <span className="text-[11px]">Auto: Playing</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-[#666] dark:text-[#94A3B8]" />
                <span className="text-[11px]">Auto: Paused</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sound.playClick();
              setSelectedCategory(cat);
              setCurrentIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              selectedCategory === cat
                ? 'bg-[#0A2647] text-white border-[#0A2647] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:border-[#38BDF8] shadow-xs'
                : 'bg-white dark:bg-[#131E32] text-[#666] dark:text-[#94A3B8] border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Spotlight Testimonial Display (Geometric Balance Card) */}
      <div className="relative bg-white dark:bg-[#131E32] rounded-2xl border border-[#E5E5E5] dark:border-[#1E293B] shadow-xs overflow-hidden">
        {/* Subtle Decorative Top Watermark Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-[#0A2647]/5 dark:from-[#38BDF8]/5 to-transparent rounded-bl-full pointer-events-none" />

        <div className="p-6 sm:p-10 relative z-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentItem.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Recruiter Profile & Company Info (5 cols) */}
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E5E5E5] dark:border-[#1E293B] pb-6 lg:pb-0 lg:pr-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white dark:border-[#1E293B] shadow-md bg-[#F0F4F8] dark:bg-[#0B1120]">
                      <img
                        src={currentItem.avatar}
                        alt={currentItem.recruiterName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {currentItem.verifiedPartner && (
                      <div 
                        className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] flex items-center justify-center shadow-xs"
                        title="Verified Campus Recruiter"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-[#0A2647]/10 dark:bg-[#38BDF8]/15 text-[#0A2647] dark:text-[#38BDF8] font-bold border border-[#0A2647]/20 dark:border-[#38BDF8]/30">
                        {currentItem.companyTier}
                      </span>
                    </div>
                    <h3 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#F8FAFC]">
                      {currentItem.recruiterName}
                    </h3>
                    <p className="text-xs text-[#555] dark:text-[#94A3B8] font-sans font-medium">
                      {currentItem.designation}
                    </p>
                  </div>
                </div>

                {/* Company banner */}
                <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg overflow-hidden bg-white dark:bg-[#1E293B] border border-[#E5E5E5] dark:border-[#334155] p-1 flex items-center justify-center flex-shrink-0">
                      <img
                        src={currentItem.companyLogo}
                        alt={currentItem.company}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-serif font-bold text-xs text-[#1A1A1A] dark:text-[#F8FAFC] block truncate">
                        {currentItem.company}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-[#777] dark:text-[#94A3B8]">
                        <MapPin className="w-2.5 h-2.5 text-[#0A2647] dark:text-[#38BDF8]" />
                        <span className="truncate">{currentItem.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Batch & Roles Hired Tags */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#888] dark:text-[#64748B]">Hiring Cycle:</span>
                    <span className="font-semibold text-[#0A2647] dark:text-[#38BDF8]">{currentItem.batchHired}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#888] dark:text-[#64748B] block mb-1">
                      Roles Onboarded:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentItem.rolesHired.map((role, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1E293B] border border-[#E5E5E5] dark:border-[#334155] text-[10px] font-sans text-[#333] dark:text-[#E2E8F0]"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Key Quotation & Highlight (8 cols) */}
              <div className="lg:col-span-8 flex flex-col justify-between h-full">
                <div>
                  {/* Star Rating & Quote Badge */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(currentItem.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="text-xs font-mono font-bold ml-1.5 text-[#1A1A1A] dark:text-[#F8FAFC]">
                        5.0 / 5.0
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 flex items-center justify-center text-[#0A2647] dark:text-[#38BDF8]">
                      <Quote className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Primary Testimonial Text */}
                  <blockquote className="font-serif italic text-base sm:text-lg text-[#1A1A1A] dark:text-[#F8FAFC] leading-relaxed mb-6">
                    &ldquo;{currentItem.feedback}&rdquo;
                  </blockquote>

                  {/* Key Strength Callout Box */}
                  <div className="p-4 rounded-xl bg-[#F0F4F8]/80 dark:bg-[#0B1120] border border-[#0A2647]/15 dark:border-[#38BDF8]/20 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-md bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#0A2647] dark:text-[#38BDF8] block">
                        Observed Technical Strength:
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#F8FAFC] font-sans">
                        {currentItem.keyStrength}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive CTAs inside testimonial */}
                <div className="mt-8 pt-4 border-t border-[#E5E5E5] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#666] dark:text-[#94A3B8]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
                    <span>Verified Corporate Recruitment Partner</span>
                  </div>

                  <button
                    onClick={() => {
                      sound.playClick();
                      onOpenDriveModal();
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-all cursor-pointer shadow-xs group"
                  >
                    <span>Schedule Recruitment Drive</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Bottom Control Bar */}
        <div className="bg-[#F8F9FA] dark:bg-[#0B1120] border-t border-[#E5E5E5] dark:border-[#1E293B] px-6 py-3.5 flex items-center justify-between">
          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2">
            {filteredTestimonials.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSelect(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? 'w-6 h-2 bg-[#0A2647] dark:bg-[#38BDF8]'
                    : 'w-2 h-2 bg-[#CCC] dark:bg-[#334155] hover:bg-[#888]'
                }`}
              />
            ))}
            <span className="text-[11px] font-mono text-[#666] dark:text-[#94A3B8] ml-2">
              {currentIndex + 1} of {filteredTestimonials.length}
            </span>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="w-8 h-8 rounded-full border border-[#E5E5E5] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-[#F8FAFC] flex items-center justify-center hover:bg-[#0A2647] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#0B1120] transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="w-8 h-8 rounded-full border border-[#E5E5E5] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-[#F8FAFC] flex items-center justify-center hover:bg-[#0A2647] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#0B1120] transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Select Partner Thumbnails Strip */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {RECRUITER_TESTIMONIALS.map((t, idx) => {
          const isCurrent = t.id === currentItem.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                const targetIdx = filteredTestimonials.findIndex((item) => item.id === t.id);
                if (targetIdx !== -1) {
                  handleSelect(targetIdx);
                } else {
                  setSelectedCategory('All Partners');
                  const globalIdx = RECRUITER_TESTIMONIALS.findIndex((item) => item.id === t.id);
                  handleSelect(globalIdx);
                }
              }}
              className={`card-pop p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                isCurrent
                  ? 'bg-white dark:bg-[#131E32] border-[#0A2647] dark:border-[#38BDF8] shadow-xs ring-1 ring-[#0A2647]/30 dark:ring-[#38BDF8]/40'
                  : 'bg-[#F8F9FA] dark:bg-[#0B1120] border-[#E5E5E5] dark:border-[#334155] hover:border-[#999]'
              }`}
            >
              <div className="w-7 h-7 rounded-md overflow-hidden bg-white dark:bg-[#1E293B] border border-[#E5E5E5] dark:border-[#334155] p-0.5 flex-shrink-0">
                <img
                  src={t.companyLogo}
                  alt={t.company}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="min-w-0">
                <span className="font-serif font-bold text-[11px] text-[#1A1A1A] dark:text-[#F8FAFC] block truncate">
                  {t.company.split(' ')[0]}
                </span>
                <span className="text-[9px] font-mono text-[#888] dark:text-[#64748B] block truncate">
                  {t.recruiterName.split(' ')[0]}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </motion.section>
  );
};
