import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Calendar, Tag, Maximize2 } from 'lucide-react';
import { GALLERY_COLLECTION } from '../../data/departmentData';
import { LightboxModal } from '../LightboxModal';
import { sound } from '../../utils/sound';

export const GalleryView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'All',
    'Campus & Infrastructure',
    'Hackathons & Events',
    'Labs & Innovation',
    'Convocation & Milestones',
    'Student Life'
  ];

  const filteredItems = GALLERY_COLLECTION.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div id="gallery-view" className="py-4 sm:py-6">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] dark:border-[#1E293B] pb-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8]" />
              <span className="text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-[0.2em]">
                Visual Campus Dossier &bull; Aizawl, Mizoram
              </span>
            </div>
            <h1 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#0A2647] dark:text-[#F8FAFC] tracking-tight">
              Life, Innovation &amp; Infrastructure
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-2 max-w-3xl leading-relaxed font-sans">
              Explore the serene mountain campus at Tanhril, state-of-the-art computer engineering labs, hackathons, and corporate interaction events.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2 text-xs font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap text-xs uppercase tracking-wider font-semibold ${
                selectedCategory === cat
                  ? 'bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] shadow-xs'
                  : 'bg-white dark:bg-[#131E32] text-[#555] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F1F3F5] dark:hover:bg-[#1E293B] border border-[#E5E5E5] dark:border-[#1E293B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              sound.playClick();
              setLightboxIndex(idx);
            }}
            className="card-pop group relative rounded-2xl overflow-hidden bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50 transition-all cursor-pointer flex flex-col justify-between shadow-xs"
          >
            <div className="relative h-64 w-full overflow-hidden bg-[#F1F3F5] dark:bg-[#0B1120]">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 group-hover:opacity-70 transition-opacity" />

              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-[#131E32]/95 backdrop-blur-md text-[10px] font-mono font-semibold text-[#0A2647] dark:text-[#38BDF8] border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                  {item.category}
                </span>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-white/90 dark:bg-[#131E32]/90 text-[#1A1A1A] dark:text-white shadow-xs">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-serif italic font-bold text-white text-base leading-snug group-hover:text-amber-200 dark:group-hover:text-[#38BDF8] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-200 mt-1 line-clamp-2 font-sans">
                  {item.caption}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-300 mt-2 font-medium">
                  <Calendar className="w-3 h-3 text-white" />
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          isOpen={lightboxIndex !== null}
          currentIndex={lightboxIndex}
          items={filteredItems}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}
    </div>
  );
};

