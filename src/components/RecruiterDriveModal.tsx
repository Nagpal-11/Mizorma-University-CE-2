import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Briefcase, Calendar, MapPin, Mail, Phone, Building2, Sparkles, Send } from 'lucide-react';
import { DEPARTMENT_INFO } from '../data/departmentData';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface RecruiterDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterDriveModal: React.FC<RecruiterDriveModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    companyName: '',
    hrName: '',
    hrEmail: '',
    hrPhone: '',
    jobRole: 'Software Development Engineer (SDE)',
    ctcRange: '₹10 - 18 LPA',
    preferredMode: 'Virtual (Online Assessment & Interview)',
    targetBatch: '2025 Graduating Batch',
    tentativeDates: '',
    requirements: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      companyName: '',
      hrName: '',
      hrEmail: '',
      hrPhone: '',
      jobRole: 'Software Development Engineer (SDE)',
      ctcRange: '₹10 - 18 LPA',
      preferredMode: 'Virtual (Online Assessment & Interview)',
      targetBatch: '2025 Graduating Batch',
      tentativeDates: '',
      requirements: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          className="bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col text-[#1A1A1A] dark:text-[#F8FAFC]"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between bg-[#F8F9FA] dark:bg-[#0B1120]">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8]" />
                <span className="text-[10px] font-mono uppercase text-[#0A2647] dark:text-[#38BDF8] font-bold tracking-wider">
                  FAST-TRACK RECRUITMENT DESK
                </span>
              </div>
              <h2 className="text-xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mt-1">
                Schedule a Campus or Virtual Recruitment Drive
              </h2>
              <p className="text-xs text-[#666] dark:text-[#94A3B8]">
                Direct connect with MZU Computer Engineering T&amp;P Cell
              </p>
            </div>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-2 rounded-full border border-[#E5E5E5] dark:border-[#334155] text-[#666] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6 overflow-y-auto max-h-[75vh]">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">
                  Recruitment Inquiry Received!
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] max-w-md mx-auto leading-relaxed font-sans">
                  Thank you for choosing <strong className="text-[#1A1A1A] dark:text-[#F8FAFC]">Mizoram University CSE</strong>. Our Training &amp; Placement Coordinator (<span className="text-[#0A2647] dark:text-[#38BDF8] font-semibold">{DEPARTMENT_INFO.tnpContacts.facultyCoordinator}</span>) and student team will reach out to <span className="text-[#1A1A1A] dark:text-[#F8FAFC] font-mono font-semibold">{formData.hrEmail || 'your email'}</span> within 12 business hours with candidate rosters and test schedules.
                </p>

                <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#1E293B] text-xs font-mono text-left max-w-md mx-auto space-y-1 text-[#4A5568] dark:text-[#94A3B8]">
                  <div><strong className="text-[#1A1A1A] dark:text-[#F8FAFC]">Company:</strong> {formData.companyName || 'Corporate Partner'}</div>
                  <div><strong className="text-[#1A1A1A] dark:text-[#F8FAFC]">Role:</strong> {formData.jobRole}</div>
                  <div><strong className="text-[#1A1A1A] dark:text-[#F8FAFC]">Mode:</strong> {formData.preferredMode}</div>
                  <div><strong className="text-[#1A1A1A] dark:text-[#F8FAFC]">T&amp;P Helpline:</strong> {DEPARTMENT_INFO.tnpContacts.phone}</div>
                </div>

                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors cursor-pointer uppercase tracking-wider font-mono shadow-xs"
                  >
                    Done &amp; Return
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Company / Organization Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Google, Microsoft, Tech Startup"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">HR / Recruiter Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.hrName}
                      onChange={(e) => setFormData({ ...formData, hrName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Official Work Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="hr@company.com"
                      value={formData.hrEmail}
                      onChange={(e) => setFormData({ ...formData, hrEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Phone / WhatsApp Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.hrPhone}
                      onChange={(e) => setFormData({ ...formData, hrPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Primary Job Profile</label>
                    <select
                      value={formData.jobRole}
                      onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    >
                      <option>Software Development Engineer (SDE)</option>
                      <option>AI / Machine Learning Engineer</option>
                      <option>Cloud / DevOps / SRE Engineer</option>
                      <option>Full-Stack Web / Mobile Developer</option>
                      <option>Cyber Security &amp; Network Analyst</option>
                      <option>IoT / Embedded Firmware Engineer</option>
                      <option>6-Month Full-Time Intern</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Offered CTC Bracket</label>
                    <select
                      value={formData.ctcRange}
                      onChange={(e) => setFormData({ ...formData, ctcRange: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    >
                      <option>₹6 - 9 LPA (Core IT)</option>
                      <option>₹10 - 15 LPA (High Growth)</option>
                      <option>₹16 - 25 LPA (Product / Dream)</option>
                      <option>₹25+ LPA (Super-Dream Tier)</option>
                      <option>Internship Stipend (₹25k - 60k/month)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Preferred Hiring Mode</label>
                    <select
                      value={formData.preferredMode}
                      onChange={(e) => setFormData({ ...formData, preferredMode: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    >
                      <option>Virtual (Online Assessment &amp; Video Interviews)</option>
                      <option>On-Campus (Mizoram University, Aizawl)</option>
                      <option>Hybrid (Online Test + On-Campus Finals)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Tentative Dates / Window</label>
                    <input
                      type="text"
                      placeholder="e.g. Next Month / Sept 2025"
                      value={formData.tentativeDates}
                      onChange={(e) => setFormData({ ...formData, tentativeDates: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Special Criteria or Skillset Preferences (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Strong DSA skills, React/Node experience, minimum 7.0 CGPA, etc."
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between">
                  <span className="text-[11px] text-[#666] dark:text-[#94A3B8] font-mono">
                    Zero placement fees &bull; 100% faculty coordination
                  </span>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors shadow-xs cursor-pointer uppercase tracking-wider font-mono"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Recruitment Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

