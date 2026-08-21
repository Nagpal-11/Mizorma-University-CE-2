import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Calendar, Tag } from 'lucide-react';
import { sound } from '../utils/sound';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: {
    id: string;
    title: string;
    image: string;
    caption?: string;
    category?: string;
    date?: string;
  }[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  items,
  currentIndex,
  onNavigate,
}) => {
  if (!isOpen || items.length === 0) return null;
  const currentItem = items[currentIndex] || items[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    const nextIdx = (currentIndex - 1 + items.length) % items.length;
    onNavigate(nextIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    const nextIdx = (currentIndex + 1) % items.length;
    onNavigate(nextIdx);
  };

  return (
    <AnimatePresence>
      <div 
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 select-none"
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/10 text-zinc-300">
              {currentIndex + 1} / {items.length}
            </span>
            {currentItem.category && (
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                {currentItem.category}
              </span>
            )}
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Image Container */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="relative flex-1 flex items-center justify-center p-2 max-h-[75vh]"
        >
          <motion.img
            key={currentItem.id}
            src={currentItem.image}
            alt={currentItem.title}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
          />

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-white hover:text-black border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-white hover:text-black border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Caption */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="max-w-3xl mx-auto text-center space-y-1 bg-black/60 p-4 rounded-xl border border-white/15"
        >
          <h3 className="font-serif italic font-bold text-white text-base sm:text-lg">
            {currentItem.title}
          </h3>
          {currentItem.caption && (
            <p className="text-xs sm:text-sm text-zinc-300 font-sans">
              {currentItem.caption}
            </p>
          )}
          {currentItem.date && (
            <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-center gap-1 pt-1">
              <Calendar className="w-3 h-3 text-amber-300" />
              <span>{currentItem.date}</span>
            </div>
          )}
        </div>
      </div>
    </AnimatePresence>
  );
};
