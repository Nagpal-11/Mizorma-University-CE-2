import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  FlaskConical, 
  Users, 
  BookOpen, 
  Cpu, 
  Mail, 
  FileText, 
  Award, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles,
  Server
} from 'lucide-react';
import { FACULTY_MEMBERS, RESEARCH_LABS } from '../../data/departmentData';
import { sound } from '../../utils/sound';

export const AcademicsLabsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'programs' | 'labs' | 'faculty'>('labs');

  const tabs = [
    { id: 'labs', label: '1. Research Labs & GPU Cluster', icon: FlaskConical },
    { id: 'programs', label: '2. Degree Programs & Curriculum', icon: GraduationCap },
    { id: 'faculty', label: '3. Faculty Profiles', icon: Users },
  ];

  return (
    <div id="academics-labs-view" className="py-4 sm:py-6">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] dark:border-[#27272A] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-amber-400" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-amber-400 font-semibold uppercase tracking-[0.2em]">
                Academic Pedigree &amp; Research Infrastructure
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#FAFAFA] tracking-tight">
              Academics, Facilities &amp; Faculty
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mt-2 max-w-3xl leading-relaxed font-sans">
              Equipped with NVIDIA A100 Tensor Core GPU clusters, specialized LoRaWAN IoT testbeds, and an experienced faculty from premier IITs and NITs.
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2 text-xs font-mono">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick();
                  setActiveTab(tab.id as 'programs' | 'labs' | 'faculty');
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all cursor-pointer whitespace-nowrap text-xs uppercase tracking-wider font-semibold ${
                  isActive
                    ? 'bg-[#0A2647] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'bg-white dark:bg-[#181818] text-[#555] dark:text-[#A1A1AA] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F1F3F5] dark:hover:bg-[#27272A] border border-[#E5E5E5] dark:border-[#27272A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Research Labs */}
      {activeTab === 'labs' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-amber-400 uppercase tracking-wider font-semibold">High Performance Infrastructure</span>
              <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mt-1">
                State-of-the-Art Research Centers
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#A1A1AA] mt-1 max-w-2xl font-sans">
                Our labs are open 24/7 for undergraduate capstone research, funded doctoral dissertations, and national hackathon preparations.
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#0A2647] dark:text-amber-400 bg-[#F8F9FA] dark:bg-[#121212] px-3 py-1.5 rounded-full border border-[#E5E5E5] dark:border-[#333333] font-semibold">
              <Server className="w-4 h-4 text-[#0A2647] dark:text-amber-400" />
              <span>NVIDIA A100 GPU Grid Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_LABS.map((lab, idx) => (
              <motion.div
                key={lab.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="card-pop rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#0A2647]/50 dark:hover:border-amber-400/50 transition-all flex flex-col justify-between overflow-hidden group shadow-xs"
              >
                <div className="relative h-48 w-full bg-[#F1F3F5] dark:bg-[#121212] overflow-hidden border-b border-[#E5E5E5] dark:border-[#27272A]">
                  <img
                    src={lab.image}
                    alt={lab.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 dark:bg-[#181818]/95 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#0A2647] dark:text-amber-400 border border-[#E5E5E5] dark:border-[#333333] font-bold shadow-xs">
                    {lab.code}
                  </div>
                  <div className="absolute bottom-3 right-3 text-xs font-mono text-[#1A1A1A] dark:text-[#FAFAFA] bg-white/90 dark:bg-[#121212]/90 px-2 py-0.5 rounded border border-[#E5E5E5] dark:border-[#333333] font-semibold">
                    {lab.activeProjectsCount} Active Projects
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#FAFAFA] mb-2">{lab.name}</h4>
                    <p className="text-xs text-[#4A5568] dark:text-[#A1A1AA] leading-relaxed mb-4 font-sans">{lab.description}</p>

                    <div className="mb-4">
                      <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase tracking-wider block mb-1.5 font-semibold">Focus Areas:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {lab.focusAreas.map((area, ai) => (
                          <span key={ai} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#333333] text-[#333] dark:text-[#E4E4E7]">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase tracking-wider block mb-1.5 font-semibold">Key Laboratory Hardware &amp; Toolchains:</span>
                      <ul className="space-y-1 text-xs text-[#4A5568] dark:text-[#A1A1AA]">
                        {lab.equipment.map((eq, ei) => (
                          <li key={ei} className="flex items-center gap-1.5 font-mono text-[11px]">
                            <span className="w-1 h-1 rounded-full bg-[#0A2647] dark:bg-amber-400" />
                            <span>{eq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E5E5] dark:border-[#27272A] flex items-center justify-between text-xs font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Lead: {lab.leadFaculty}</span>
                    <span className="text-[#0A2647] dark:text-amber-400 font-semibold">&bull; 24/7 Access</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Tab 2: Degree Programs */}
      {activeTab === 'programs' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* B.Tech */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#0A2647]/50 dark:hover:border-amber-400/50 flex flex-col justify-between shadow-xs"
            >
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 font-mono text-[10px] font-bold border border-[#0A2647]/20 dark:border-amber-400/30 uppercase">
                  UNDERGRADUATE
                </span>
                <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mt-3">
                  B.Tech in Computer Engineering
                </h3>
                <p className="text-xs font-mono text-[#666] dark:text-[#A1A1AA] mt-1 font-semibold">4 Years (8 Semesters) &bull; 60 Seats</p>
                <p className="text-xs text-[#4A5568] dark:text-[#A1A1AA] mt-3 leading-relaxed font-sans">
                  Admission via JEE (Main) / CSAB Central Counseling. Rigorous curriculum covering Data Structures, Algorithms, OS, Distributed Systems, AI, and Full-Stack Engineering.
                </p>

                <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#27272A] space-y-2 text-xs">
                  <div className="flex justify-between font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Total Credits:</span>
                    <span className="text-[#1A1A1A] dark:text-[#FAFAFA] font-bold">160 Credits</span>
                  </div>
                  <div className="flex justify-between font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Internship:</span>
                    <span className="text-[#0A2647] dark:text-amber-400 font-bold">6-Month Final Sem</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* M.Tech */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#0A2647]/50 dark:hover:border-amber-400/50 flex flex-col justify-between shadow-xs"
            >
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 font-mono text-[10px] font-bold border border-[#0A2647]/20 dark:border-amber-400/30 uppercase">
                  POSTGRADUATE
                </span>
                <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mt-3">
                  M.Tech in Computer Science
                </h3>
                <p className="text-xs font-mono text-[#666] dark:text-[#A1A1AA] mt-1 font-semibold">2 Years (4 Semesters) &bull; GATE Qualified</p>
                <p className="text-xs text-[#4A5568] dark:text-[#A1A1AA] mt-3 leading-relaxed font-sans">
                  Advanced specializations in Deep Learning, High Performance Computing, Distributed Consensus, and Wireless Cyber-Physical Networks.
                </p>

                <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#27272A] space-y-2 text-xs">
                  <div className="flex justify-between font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Total Credits:</span>
                    <span className="text-[#1A1A1A] dark:text-[#FAFAFA] font-bold">72 Credits</span>
                  </div>
                  <div className="flex justify-between font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Research Thesis:</span>
                    <span className="text-[#0A2647] dark:text-amber-400 font-bold">1 Full Year</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Ph.D */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#0A2647]/50 dark:hover:border-amber-400/50 flex flex-col justify-between shadow-xs"
            >
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0A2647]/5 dark:bg-amber-400/10 text-[#0A2647] dark:text-amber-400 font-mono text-[10px] font-bold border border-[#0A2647]/20 dark:border-amber-400/30 uppercase">
                  DOCTORAL RESEARCH
                </span>
                <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mt-3">
                  Doctor of Philosophy (Ph.D.)
                </h3>
                <p className="text-xs font-mono text-[#666] dark:text-[#A1A1AA] mt-1 font-semibold">3-5 Years &bull; UGC / CSIR NET / JRF</p>
                <p className="text-xs text-[#4A5568] dark:text-[#A1A1AA] mt-3 leading-relaxed font-sans">
                  Cutting-edge doctoral investigations supported by full institute fellowships, international publication grants, and collaborative industry projects.
                </p>

                <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#27272A] space-y-2 text-xs">
                  <div className="flex justify-between font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Focus:</span>
                    <span className="text-[#0A2647] dark:text-amber-400 font-bold">NLP, Edge AI &amp; Cloud</span>
                  </div>
                  <div className="flex justify-between font-mono text-[#666] dark:text-[#A1A1AA]">
                    <span>Fellowship:</span>
                    <span className="text-[#1A1A1A] dark:text-[#FAFAFA] font-bold">UGC / MeitY JRF</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Tab 3: Faculty */}
      {activeTab === 'faculty' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {FACULTY_MEMBERS.map((faculty, idx) => (
            <motion.div
              key={faculty.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="card-pop p-6 rounded-2xl bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] hover:border-[#0A2647]/50 dark:hover:border-amber-400/50 transition-all flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#333333] overflow-hidden flex-shrink-0 shadow-2xs">
                    <img
                      src={faculty.photo}
                      alt={faculty.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif italic font-bold text-lg text-[#1A1A1A] dark:text-[#FAFAFA]">{faculty.name}</h3>
                    <div className="text-xs font-mono text-[#0A2647] dark:text-amber-400 font-semibold">{faculty.designation}</div>
                    <div className="text-[11px] text-[#666] dark:text-[#A1A1AA] font-mono mt-0.5">{faculty.qualification}</div>
                  </div>
                </div>

                <p className="text-xs text-[#4A5568] dark:text-[#A1A1AA] leading-relaxed mb-4 font-sans">
                  {faculty.bio}
                </p>

                <div className="mb-4">
                  <span className="text-[10px] font-mono text-[#666] dark:text-[#A1A1AA] uppercase tracking-wider block mb-1.5 font-semibold">Specialized Research Interests:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {faculty.researchInterests.map((interest, ii) => (
                      <span key={ii} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F8F9FA] dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#333333] text-[#333] dark:text-[#E4E4E7]">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#27272A] flex items-center justify-between text-xs font-mono">
                <div className="text-[#666] dark:text-[#A1A1AA] flex items-center gap-3">
                  <span>{faculty.publicationsCount} Publications</span>
                  <span>&bull;</span>
                  <span>{faculty.patentsCount} Patents</span>
                </div>
                <a
                  href={`mailto:${faculty.email}`}
                  className="flex items-center gap-1 text-[#0A2647] dark:text-amber-400 hover:underline font-semibold"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{faculty.email}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

