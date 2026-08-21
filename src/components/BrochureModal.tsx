import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer, CheckCircle, Building, Award, Users, BookOpen, Sparkles } from 'lucide-react';
import { DEPARTMENT_INFO, PLACEMENT_STATS, RECRUITER_PARTNERS, BATCH_TALENT_PROFILES } from '../data/departmentData';
import { sound } from '../utils/sound';
import { downloadBrochurePDF } from '../utils/brochureDownload';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDriveModal: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  onOpenDriveModal,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'stats' | 'curriculum' | 'recruiters'>('summary');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          className="bg-white dark:bg-[#0F172A] border border-[#E5E5E5] dark:border-[#1E293B] w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] text-[#1A1A1A] dark:text-[#F8FAFC]"
        >
          {/* Modal Header */}
          <div className="p-4 sm:p-6 border-b border-[#E5E5E5] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4 bg-[#F8F9FA] dark:bg-[#0B1120]">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono text-[10px] font-semibold tracking-wider uppercase">
                  OFFICIAL T&amp;P DOCUMENT
                </span>
                <span className="text-[#666] dark:text-[#94A3B8] text-xs font-mono">ACADEMIC YEAR 2024-2026</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif italic font-bold text-[#0A2647] dark:text-[#F8FAFC] mt-1">
                Campus Recruitment Brochure &amp; Talent Dossier
              </h2>
              <p className="text-xs text-[#666] dark:text-[#94A3B8] font-sans">
                Department of Computer Engineering &bull; Mizoram University (A Central University)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="brochure-download-btn"
                onClick={downloadBrochurePDF}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-semibold text-xs hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors shadow-xs cursor-pointer uppercase tracking-wider font-mono"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download / Print PDF</span>
              </button>
              <button
                id="close-brochure-modal-btn"
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                className="p-2 rounded-full border border-[#E5E5E5] dark:border-[#334155] text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Brochure Sub-Tabs */}
          <div className="flex items-center gap-2 px-6 pt-3 border-b border-[#E5E5E5] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] overflow-x-auto text-xs font-medium">
            <button
              onClick={() => { sound.playClick(); setActiveTab('summary'); }}
              className={`pb-3 px-3 transition-colors border-b-2 font-mono uppercase tracking-wider cursor-pointer ${
                activeTab === 'summary' 
                  ? 'border-[#0A2647] dark:border-[#38BDF8] text-[#0A2647] dark:text-[#38BDF8] font-bold' 
                  : 'border-transparent text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              1. Executive Summary
            </button>
            <button
              onClick={() => { sound.playClick(); setActiveTab('stats'); }}
              className={`pb-3 px-3 transition-colors border-b-2 font-mono uppercase tracking-wider cursor-pointer ${
                activeTab === 'stats' 
                  ? 'border-[#0A2647] dark:border-[#38BDF8] text-[#0A2647] dark:text-[#38BDF8] font-bold' 
                  : 'border-transparent text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              2. Placement Metrics
            </button>
            <button
              onClick={() => { sound.playClick(); setActiveTab('curriculum'); }}
              className={`pb-3 px-3 transition-colors border-b-2 font-mono uppercase tracking-wider cursor-pointer ${
                activeTab === 'curriculum' 
                  ? 'border-[#0A2647] dark:border-[#38BDF8] text-[#0A2647] dark:text-[#38BDF8] font-bold' 
                  : 'border-transparent text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              3. Batch Skills &amp; Labs
            </button>
            <button
              onClick={() => { sound.playClick(); setActiveTab('recruiters'); }}
              className={`pb-3 px-3 transition-colors border-b-2 font-mono uppercase tracking-wider cursor-pointer ${
                activeTab === 'recruiters' 
                  ? 'border-[#0A2647] dark:border-[#38BDF8] text-[#0A2647] dark:text-[#38BDF8] font-bold' 
                  : 'border-transparent text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              4. Recruiter Guide &amp; T&amp;P Desk
            </button>
          </div>

          {/* Modal Scrollable Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#1A1A1A] dark:text-[#F8FAFC] leading-relaxed font-sans text-sm bg-white dark:bg-[#0F172A]">
            {activeTab === 'summary' && (
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-[#F8F9FA] dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B]">
                  <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] uppercase tracking-wider font-bold block mb-2">
                    [ Why Partner With Mizoram University CSE? ]
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-3">
                    Engineers Trained in Computational Depth &amp; Resilient Problem-Solving
                  </h3>
                  <p className="text-[#4A5568] dark:text-[#94A3B8] leading-relaxed mb-4 text-xs sm:text-sm">
                    The Department of Computer Engineering at Mizoram University (School of Engineering &amp; Technology) brings together students from across India selected through rigorous national admissions (JEE Main / CSAB / Central University entrance). Our graduates embody a rare combination of deep algorithmic foundations, practical hands-on software development mastery, and high adaptability.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                    {DEPARTMENT_INFO.highlights.slice(0, 4).map((h, i) => (
                      <div key={i} className="p-4 rounded-lg bg-white dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                        <div className="text-[10px] text-[#666] dark:text-[#94A3B8] font-mono uppercase font-semibold">{h.label}</div>
                        <div className="text-xl sm:text-2xl font-bold font-serif italic text-[#0A2647] dark:text-[#38BDF8] mt-1">{h.value}</div>
                        <div className="text-[11px] text-[#4A5568] dark:text-[#64748B] font-mono mt-0.5">{h.subtext}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl border border-[#E5E5E5] dark:border-[#1E293B] bg-[#F8F9FA] dark:bg-[#131E32]">
                    <h4 className="font-serif italic text-base font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-2 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
                      Academic Pedigree &amp; Accreditation
                    </h4>
                    <ul className="space-y-2 text-xs text-[#4A5568] dark:text-[#94A3B8]">
                      <li>&bull; <strong className="text-[#1A1A1A] dark:text-white">NAAC Grade &quot;A&quot;</strong> Central University with NIRF recognition.</li>
                      <li>&bull; AICTE approved, Outcome-Based Education (OBE) curriculum aligned with IEEE-ACM CS2023 international guidelines.</li>
                      <li>&bull; 100% of core faculty hold Ph.Ds from IITs, NITs, and premier central institutions.</li>
                      <li>&bull; ₹4.8+ Crores in active funded research projects from MeitY, DST, and SERB.</li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl border border-[#E5E5E5] dark:border-[#1E293B] bg-[#F8F9FA] dark:bg-[#131E32]">
                    <h4 className="font-serif italic text-base font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-2 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
                      Hiring Flexibility for HR Teams
                    </h4>
                    <ul className="space-y-2 text-xs text-[#4A5568] dark:text-[#94A3B8]">
                      <li>&bull; <strong className="text-[#1A1A1A] dark:text-white">Seamless Virtual Hiring:</strong> High-bandwidth campus fiber for Zoom/Teams/HackerRank assessments.</li>
                      <li>&bull; <strong className="text-[#1A1A1A] dark:text-white">8th Semester Full-Time Internships:</strong> Students available for 6-month continuous corporate internships starting January.</li>
                      <li>&bull; Zero placement coordination fee, fast 24-hour turnaround for offer rollouts.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-1">
                    Multi-Year Placement Performance
                  </h3>
                  <p className="text-xs text-[#666] dark:text-[#94A3B8]">
                    Consistent growth in average salary packages and tier-1 product/enterprise offers.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border border-[#E5E5E5] dark:border-[#1E293B] rounded-xl overflow-hidden">
                    <thead className="bg-[#F8F9FA] dark:bg-[#131E32] font-mono text-[#1A1A1A] dark:text-[#F8FAFC] border-b border-[#E5E5E5] dark:border-[#1E293B]">
                      <tr>
                        <th className="p-3">Academic Year</th>
                        <th className="p-3">Highest CTC</th>
                        <th className="p-3">Average CTC</th>
                        <th className="p-3">Median CTC</th>
                        <th className="p-3">Placement Rate</th>
                        <th className="p-3">Total Offers</th>
                        <th className="p-3">Hiring Partners</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E5] dark:divide-[#1E293B] font-mono">
                      {PLACEMENT_STATS.map((stat, idx) => (
                        <tr key={idx} className="hover:bg-[#F8F9FA] dark:hover:bg-[#1E293B]/50 transition-colors">
                          <td className="p-3 font-bold text-[#1A1A1A] dark:text-white">{stat.year}</td>
                          <td className="p-3 text-[#0A2647] dark:text-[#38BDF8] font-bold">₹{stat.highestPackageLPA} LPA</td>
                          <td className="p-3 text-[#1A1A1A] dark:text-white font-semibold">₹{stat.averagePackageLPA} LPA</td>
                          <td className="p-3 text-[#555] dark:text-[#94A3B8]">₹{stat.medianPackageLPA} LPA</td>
                          <td className="p-3 font-semibold text-[#0A2647] dark:text-[#38BDF8]">{stat.placementRatePercentage}%</td>
                          <td className="p-3 text-[#555] dark:text-[#94A3B8]">{stat.totalOffers}</td>
                          <td className="p-3 text-[#555] dark:text-[#94A3B8]">{stat.participatingCompanies}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-5 rounded-xl border border-[#E5E5E5] dark:border-[#1E293B] bg-[#F8F9FA] dark:bg-[#131E32]">
                  <div className="font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] text-sm mb-1">Key Recruiter Takeaway</div>
                  <p className="text-xs text-[#4A5568] dark:text-[#94A3B8] leading-relaxed">
                    Over 50% of our graduating batch secures offers in the ₹12–32.4 LPA bracket across product engineering, cloud infrastructure, AI labs, and high-performance distributed systems.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-1">
                    Graduating Batch Competency Matrix (2025/2026)
                  </h3>
                  <p className="text-xs text-[#666] dark:text-[#94A3B8]">
                    Distribution of specialized technical proficiencies across the final and pre-final year cohorts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BATCH_TALENT_PROFILES.map((prof, i) => (
                    <div key={i} className="p-4 rounded-xl border border-[#E5E5E5] dark:border-[#1E293B] bg-white dark:bg-[#131E32] shadow-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] text-sm">{prof.domain}</span>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F1F3F5] dark:bg-[#1E293B] text-[#0A2647] dark:text-[#38BDF8] font-semibold">{prof.count}</span>
                      </div>
                      <p className="text-xs text-[#666] dark:text-[#94A3B8] mb-3">{prof.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {prof.skills.map((s, si) => (
                          <span key={si} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#4A5568] dark:text-[#CBD5E1] font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'recruiters' && (
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-[#F8F9FA] dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B]">
                  <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] uppercase tracking-wider font-bold block mb-2">
                    [ Recruitment Drive Workflow ]
                  </span>
                  <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-4">
                    4-Step Hassle-Free Campus Recruitment
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-lg bg-white dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                      <div className="w-7 h-7 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono font-bold text-xs flex items-center justify-center mb-2">1</div>
                      <h5 className="font-serif italic font-bold text-xs text-[#1A1A1A] dark:text-[#F8FAFC] mb-1">Submit JNF</h5>
                      <p className="text-[11px] text-[#666] dark:text-[#94A3B8]">Share Job Notification Form with CTC &amp; role details via our portal or email.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                      <div className="w-7 h-7 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono font-bold text-xs flex items-center justify-center mb-2">2</div>
                      <h5 className="font-serif italic font-bold text-xs text-[#1A1A1A] dark:text-[#F8FAFC] mb-1">Slot Confirmation</h5>
                      <p className="text-[11px] text-[#666] dark:text-[#94A3B8]">T&amp;P cell confirms assessment and interview slots within 24 business hours.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                      <div className="w-7 h-7 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono font-bold text-xs flex items-center justify-center mb-2">3</div>
                      <h5 className="font-serif italic font-bold text-xs text-[#1A1A1A] dark:text-[#F8FAFC] mb-1">Assessments</h5>
                      <p className="text-[11px] text-[#666] dark:text-[#94A3B8]">Online coding tests, hackathons, or PPT presentations conducted smoothly.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                      <div className="w-7 h-7 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-mono font-bold text-xs flex items-center justify-center mb-2">4</div>
                      <h5 className="font-serif italic font-bold text-xs text-[#1A1A1A] dark:text-[#F8FAFC] mb-1">Interviews &amp; Rollout</h5>
                      <p className="text-[11px] text-[#666] dark:text-[#94A3B8]">Interviews conducted (Virtual/Physical). Instant offer letter handovers.</p>
                    </div>
                  </div>
                </div>

                {/* T&P Contacts */}
                <div className="p-5 rounded-xl border border-[#E5E5E5] dark:border-[#1E293B] bg-[#F8F9FA] dark:bg-[#131E32] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-[#666] dark:text-[#94A3B8]">Training &amp; Placement Cell Contact:</div>
                    <div className="font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] text-sm mt-0.5">{DEPARTMENT_INFO.tnpContacts.facultyCoordinator}</div>
                    <div className="text-xs text-[#666] dark:text-[#94A3B8]">{DEPARTMENT_INFO.tnpContacts.email} &bull; {DEPARTMENT_INFO.tnpContacts.phone}</div>
                  </div>
                  <button
                    id="brochure-schedule-drive-btn"
                    onClick={() => {
                      sound.playClick();
                      onClose();
                      onOpenDriveModal();
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors cursor-pointer uppercase tracking-wider font-mono shadow-xs"
                  >
                    Schedule Recruitment Drive &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="p-4 border-t border-[#E5E5E5] dark:border-[#1E293B] bg-[#F8F9FA] dark:bg-[#0B1120] flex items-center justify-between text-xs font-mono text-[#666] dark:text-[#94A3B8]">
            <span>Mizoram University &bull; School of Engineering &amp; Technology</span>
            <span className="text-[#0A2647] dark:text-[#38BDF8] font-semibold">Ready for 2025/2026 Hiring</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
