import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle, 
  Plane, 
  Building, 
  Calendar, 
  FileText, 
  ArrowUpRight, 
  HelpCircle 
} from 'lucide-react';
import { DEPARTMENT_INFO } from '../../data/departmentData';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface ContactViewProps {
  onOpenBrochure: () => void;
  onOpenDriveModal: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onOpenBrochure,
  onOpenDriveModal,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Campus Recruitment Inquiry (2025/2026)',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'How do corporate recruiters reach Mizoram University campus in Aizawl?',
      a: 'Aizawl is connected via Lengpui Airport (AJL) with daily flights from Kolkata, Guwahati, and Delhi. University guest house accommodation and airport pickup/drop are arranged for visiting recruitment teams.'
    },
    {
      q: 'Can our company conduct 100% virtual campus placement drives?',
      a: 'Yes! Over 60% of our hiring drives are conducted virtually via HackerRank/TestGorilla and video interview panels with high-speed campus gigabit fiber.'
    },
    {
      q: 'When are 8th semester students available for full-time internships?',
      a: 'Graduating final-year B.Tech students are available for full-time corporate internships starting in January for a continuous 6-month period.'
    },
    {
      q: 'Is there any fee charged to companies for recruiting from MZU?',
      a: 'Zero fees. Mizoram University is a Central Government University and provides all placement infrastructure and logistical coordination free of cost.'
    }
  ];

  return (
    <div id="contact-view" className="py-4 sm:py-6">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] dark:border-[#1E293B] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8]" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-[0.2em]">
                Training &amp; Placement Coordination Portal
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#F8FAFC] tracking-tight">
              Connect With MZU Computer Engineering
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-2 max-w-3xl leading-relaxed font-sans">
              Reach out to our T&amp;P faculty lead, student placement coordinators, or schedule an on-campus / virtual recruitment session.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: T&P Contacts & Travel Guide */}
        <div className="space-y-6">
          {/* Main Faculty Contact Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] space-y-4 shadow-xs"
          >
            <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] uppercase tracking-wider block font-bold">
              [ Head of Placement Cell ]
            </span>
            <div>
              <h3 className="font-serif italic font-bold text-2xl text-[#1A1A1A] dark:text-[#F8FAFC]">
                {DEPARTMENT_INFO.tnpContacts.facultyCoordinator}
              </h3>
              <p className="text-xs text-[#666] dark:text-[#94A3B8] font-mono mt-0.5 font-semibold">
                {DEPARTMENT_INFO.tnpContacts.designation}
              </p>
            </div>

            <div className="space-y-2 text-xs font-mono text-[#4A5568] dark:text-[#94A3B8] pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
                <a href={`mailto:${DEPARTMENT_INFO.tnpContacts.email}`} className="hover:underline text-[#0A2647] dark:text-[#38BDF8] font-semibold">
                  {DEPARTMENT_INFO.tnpContacts.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
                <span className="text-[#1A1A1A] dark:text-[#F8FAFC] font-semibold">{DEPARTMENT_INFO.tnpContacts.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8] mt-0.5 flex-shrink-0" />
                <span>{DEPARTMENT_INFO.tnpContacts.address}</span>
              </div>
            </div>
          </motion.div>

          {/* Student Placement Coordinators */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] shadow-xs"
          >
            <span className="text-[10px] font-mono text-[#666] dark:text-[#94A3B8] uppercase tracking-wider block mb-3 font-semibold">
              Student Placement Leads (24/7 Helpline)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DEPARTMENT_INFO.tnpContacts.studentCoordinators.map((coord, ci) => (
                <div key={ci} className="p-3.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-xs">
                  <div className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#F8FAFC]">{coord.name}</div>
                  <div className="text-[10px] text-[#0A2647] dark:text-[#38BDF8] font-mono mt-0.5 font-semibold">{coord.role}</div>
                  <div className="font-mono text-[#666] dark:text-[#94A3B8] mt-2 space-y-0.5 text-[11px]">
                    <div>{coord.phone}</div>
                    <div className="text-[#888] dark:text-[#64748B]">{coord.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recruiter Travel Assistance */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] space-y-3 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <Plane className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
              <h4 className="font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] text-base">Recruiter Travel &amp; Hospitality</h4>
            </div>
            <p className="text-xs text-[#4A5568] dark:text-[#94A3B8] leading-relaxed font-sans">
              Visiting recruitment executives are hosted at the Mizoram University VIP Guest House overlooking the Aizawl valley. University transport is coordinated directly from Lengpui Airport (AJL).
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[10px] font-mono text-[#666] dark:text-[#94A3B8]">
              <span className="px-2.5 py-1 rounded-md bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155]">Daily Flights: Kolkata (CCU) &bull; 1 hr</span>
              <span className="px-2.5 py-1 rounded-md bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155]">Guwahati (GAU) &bull; 50 mins</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Direct HR Inquiry Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] flex flex-col justify-between shadow-xs"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] uppercase tracking-wider font-bold">
                [ Quick Message to Placement Cell ]
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  onOpenDriveModal();
                }}
                className="text-xs font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold underline hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
              >
                Or Open Drive Booking &rarr;
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-4">
              Send an Official Recruitment Query
            </h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3 my-8"
              >
                <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <h4 className="text-lg font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">Message Dispatched</h4>
                <p className="text-xs text-[#4A5568] dark:text-[#94A3B8] leading-relaxed font-sans">
                  Thank you, <strong className="text-[#1A1A1A] dark:text-white">{formData.name}</strong>. Our T&amp;P office will respond to <strong className="text-[#0A2647] dark:text-[#38BDF8]">{formData.email}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold underline pt-2 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Your Name / Organization *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Ananya Sen (Tech Recruiter, Google)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Email Address *</label>
                  <input
                    required
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#4A5568] dark:text-[#94A3B8] font-mono mb-1 font-medium">Message / Job Description Details *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write details about the hiring roles, tentative timeline, eligibility, etc."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] text-[#1A1A1A] dark:text-[#F8FAFC] placeholder:text-[#888] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#0A2647] dark:focus:border-[#38BDF8] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors shadow-xs cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message to T&amp;P Desk</span>
                </button>
              </form>
            )}
          </div>

          <div className="pt-6 border-t border-[#E5E5E5] dark:border-[#1E293B] mt-6 flex items-center justify-between text-[11px] font-mono text-[#666] dark:text-[#94A3B8]">
            <span>Fast response within 12 hours</span>
            <button onClick={onOpenBrochure} className="text-[#0A2647] dark:text-[#38BDF8] font-semibold hover:underline cursor-pointer">
              Download Brochure PDF
            </button>
          </div>
        </motion.div>
      </div>

      {/* Recruiter FAQs Section */}
      <div className="mt-8 pt-6 border-t border-[#E5E5E5] dark:border-[#1E293B]">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="w-5 h-5 text-[#0A2647] dark:text-[#38BDF8]" />
          <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">
            Frequently Asked Questions by Corporate HR
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, fi) => (
            <motion.div 
              key={fi}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: fi * 0.08 }}
              className="p-5 rounded-xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] shadow-xs"
            >
              <h5 className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#F8FAFC] mb-2">{faq.q}</h5>
              <p className="text-xs text-[#4A5568] dark:text-[#94A3B8] leading-relaxed font-sans">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

