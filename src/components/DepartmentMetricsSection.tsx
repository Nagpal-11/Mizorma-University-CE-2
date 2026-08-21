import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Award, 
  Building2, 
  FileText, 
  GraduationCap, 
  Cpu, 
  Sparkles, 
  ArrowUpRight, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { PageSection } from '../types';
import { sound } from '../utils/sound';

interface MetricItem {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  highlightText: string;
  description: string;
  badge: string;
  targetSection: PageSection;
  icon: React.ElementType;
  trend: string;
}

interface DepartmentMetricsSectionProps {
  onNavigate: (section: PageSection, subpage?: string) => void;
}

export const DepartmentMetricsSection: React.FC<DepartmentMetricsSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [activeMetricTab, setActiveMetricTab] = useState<'all' | 'placements' | 'research' | 'partners'>('all');

  // Set up native Intersection Observer to trigger animated counter numbers upon scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasIntersected(true);
          // Once triggered, disconnect observer so animation runs smoothly
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const metrics: MetricItem[] = [
    {
      id: 'placements',
      label: 'Total Placements & Offers',
      value: 850,
      prefix: '',
      suffix: '+',
      decimals: 0,
      highlightText: '95.8% Rate & ₹32.4 LPA Highest CTC',
      description: 'Over 850+ graduate software engineers and researchers successfully placed across Fortune 500, Tier-1 Product, and Global IT giants.',
      badge: '95.8% Batch Success',
      targetSection: 'placements',
      icon: TrendingUp,
      trend: '+14% YoY Offers',
    },
    {
      id: 'grants',
      label: 'Active Research Grants',
      value: 14,
      prefix: '',
      suffix: ' Grants',
      decimals: 0,
      highlightText: '₹4.85 Crore Total Sanctioned Funding',
      description: 'Funded high-impact national R&D programs under MeitY, DST-SERB, and AICTE spanning Edge AI Telemetry, NLP translation, and IoT.',
      badge: '₹4.85 Cr Sanctioned',
      targetSection: 'achievements',
      icon: Award,
      trend: 'DST & MeitY Funded',
    },
    {
      id: 'partners',
      label: 'Corporate & Industry Partners',
      value: 52,
      prefix: '',
      suffix: '+',
      decimals: 0,
      highlightText: 'Tier-1 Product & IT Consortium',
      description: 'Active placement recruiters, capstone research sponsors, and campus innovation MOU partners including Google, Microsoft, Amazon, Cisco, and TCS.',
      badge: '38+ Active 2025 Recruiters',
      targetSection: 'placements',
      icon: Building2,
      trend: '6-Month Internships',
    },
    {
      id: 'publications',
      label: 'Indexed Research Publications',
      value: 180,
      prefix: '',
      suffix: '+',
      decimals: 0,
      highlightText: 'IEEE, ACM & Springer Scopus Index',
      description: 'Faculty and student capstone papers, patents in hill-terrain telemetry, and international conference keynotes.',
      badge: '180+ Scopus / IEEE',
      targetSection: 'academics',
      icon: FileText,
      trend: '4 Patents Granted',
    },
  ];

  const filteredMetrics = activeMetricTab === 'all' 
    ? metrics 
    : metrics.filter(m => m.id === activeMetricTab || (activeMetricTab === 'placements' && m.id === 'placements'));

  return (
    <motion.section
      ref={sectionRef}
      id="departmental-performance-metrics"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 border-t border-[#E5E5E5] dark:border-[#1E293B]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#0A2647] dark:text-[#38BDF8] font-mono">
              Academic &amp; Institutional Milestones &bull; 2025/2026 Audit
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] dark:text-[#F8FAFC] font-bold tracking-tight">
            Departmental Performance Metrics
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-1 max-w-2xl font-sans leading-relaxed">
            Real-time quantitative verification of student placement velocity, funded research capital, and global enterprise partnerships.
          </p>
        </div>

        {/* Quick View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#EAEAEA] dark:bg-[#131E32] rounded-full border border-[#E5E5E5] dark:border-[#1E293B] text-[11px] font-mono">
          <button
            onClick={() => {
              sound.playClick();
              setActiveMetricTab('all');
            }}
            className={`px-3 py-1 rounded-full transition-all cursor-pointer font-semibold ${
              activeMetricTab === 'all'
                ? 'bg-white dark:bg-[#1E293B] text-[#0A2647] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            All Metrics
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setActiveMetricTab('placements');
            }}
            className={`px-3 py-1 rounded-full transition-all cursor-pointer font-semibold ${
              activeMetricTab === 'placements'
                ? 'bg-white dark:bg-[#1E293B] text-[#0A2647] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            Placements
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setActiveMetricTab('grants');
            }}
            className={`px-3 py-1 rounded-full transition-all cursor-pointer font-semibold ${
              activeMetricTab === 'grants'
                ? 'bg-white dark:bg-[#1E293B] text-[#0A2647] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            Research
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setActiveMetricTab('partners');
            }}
            className={`px-3 py-1 rounded-full transition-all cursor-pointer font-semibold ${
              activeMetricTab === 'partners'
                ? 'bg-white dark:bg-[#1E293B] text-[#0A2647] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            Partners
          </button>
        </div>
      </div>

      {/* Primary Key Metrics Grid with Intersection-Observer Triggered Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {filteredMetrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                sound.playClick();
                onNavigate(metric.targetSection);
              }}
              className="card-pop group relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/60 dark:hover:border-[#38BDF8]/60 transition-all flex flex-col justify-between cursor-pointer shadow-xs overflow-hidden"
            >
              {/* Card top banner with icon and trend badge */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] flex items-center justify-center text-[#0A2647] dark:text-[#38BDF8] group-hover:scale-110 group-hover:bg-[#0A2647] group-hover:text-white dark:group-hover:bg-[#38BDF8] dark:group-hover:text-[#0B1120] transition-all duration-300 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 text-[#0A2647] dark:text-[#38BDF8] font-mono text-[10px] font-bold border border-[#0A2647]/20 dark:border-[#38BDF8]/30">
                    {metric.trend}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-[#666] dark:text-[#94A3B8] font-semibold uppercase tracking-wider block mb-1">
                  {metric.label}
                </span>

                {/* Animated Counter Display */}
                <div className="flex items-baseline gap-1 my-1">
                  <span className="font-serif italic font-bold text-3xl sm:text-4xl text-[#1A1A1A] dark:text-[#F8FAFC] tracking-tight group-hover:text-[#0A2647] dark:group-hover:text-[#38BDF8] transition-colors">
                    {metric.prefix}
                    <CounterValue 
                      target={metric.value} 
                      shouldStart={hasIntersected} 
                      decimals={metric.decimals || 0} 
                    />
                    {metric.suffix}
                  </span>
                </div>

                <div className="text-xs font-semibold text-[#0A2647] dark:text-[#38BDF8] font-mono mb-2">
                  {metric.highlightText}
                </div>

                <p className="text-xs text-[#555] dark:text-[#94A3B8] leading-relaxed font-sans line-clamp-3">
                  {metric.description}
                </p>
              </div>

              {/* Card Footer Link */}
              <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between text-xs font-mono">
                <span className="text-[10px] text-[#888] dark:text-[#64748B]">Click for Matrix</span>
                <span className="text-[#0A2647] dark:text-[#38BDF8] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Pedigree Banner */}
      <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <div className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#F8FAFC]">
              Verified Central University Audited Performance &bull; NAAC Grade &quot;A&quot;
            </div>
            <div className="text-xs text-[#666] dark:text-[#94A3B8] font-sans">
              All statistical metrics certified under the School of Engineering &amp; Technology (SET) annual accreditation.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <button
            onClick={() => {
              sound.playClick();
              onNavigate('placements');
            }}
            className="text-[#0A2647] dark:text-[#38BDF8] font-semibold underline hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
          >
            Placement Statistics &rarr;
          </button>
          <span className="text-[#CCC] dark:text-[#475569]">&bull;</span>
          <button
            onClick={() => {
              sound.playClick();
              onNavigate('academics');
            }}
            className="text-[#0A2647] dark:text-[#38BDF8] font-semibold underline hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
          >
            Research Facilities &rarr;
          </button>
        </div>
      </div>
    </motion.section>
  );
};

// Smooth easing counter component triggered by Intersection Observer
interface CounterValueProps {
  target: number;
  shouldStart: boolean;
  decimals?: number;
  durationMs?: number;
}

const CounterValue: React.FC<CounterValueProps> = ({
  target,
  shouldStart,
  decimals = 0,
  durationMs = 1800,
}) => {
  const [currentVal, setCurrentVal] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime: number | null = null;
    let animFrameId: number;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);

      // Ease Out Quart: 1 - (1 - t)^4
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const val = easeProgress * target;

      setCurrentVal(val);

      if (progress < 1) {
        animFrameId = requestAnimationFrame(animateCount);
      } else {
        setCurrentVal(target);
      }
    };

    animFrameId = requestAnimationFrame(animateCount);

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [shouldStart, target, durationMs]);

  return (
    <span>
      {currentVal.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
};
