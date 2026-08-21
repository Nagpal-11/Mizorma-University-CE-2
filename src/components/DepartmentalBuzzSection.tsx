import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  CheckCircle2, 
  Sparkles, 
  ArrowUpRight, 
  ExternalLink, 
  Hash, 
  Maximize2, 
  X as CloseIcon, 
  Compass, 
  TrendingUp, 
  Layers,
  Send,
  Bookmark,
  Check
} from 'lucide-react';
import { DEPARTMENT_BUZZ_POSTS } from '../data/departmentData';
import { DepartmentBuzzPost, PageSection } from '../types';
import { sound } from '../utils/sound';

interface DepartmentalBuzzSectionProps {
  onNavigate: (section: PageSection, subpage?: string) => void;
  onOpenLightbox?: (item: { title: string; image: string; caption: string }) => void;
}

export const DepartmentalBuzzSection: React.FC<DepartmentalBuzzSectionProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    DEPARTMENT_BUZZ_POSTS.forEach(post => {
      initial[post.id] = post.stats.likes;
    });
    return initial;
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedBuzzPost, setSelectedBuzzPost] = useState<DepartmentBuzzPost | null>(null);

  const tabs = [
    { id: 'all', label: 'All Buzz' },
    { id: 'achievements', label: 'Achievements & SIH' },
    { id: 'campus', label: 'Campus Life & Drones' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'x', label: 'X (Twitter)' },
    { id: 'instagram', label: 'Instagram' },
  ];

  const popularTags = [
    '#SIH2024',
    '#MizoramUniversity',
    '#EdgeAI',
    '#TanhrilCampus',
    '#Placements2025',
    '#SkyMedic',
    '#ICPC',
    '#MZUConvocation',
  ];

  const handleToggleLike = (postId: string) => {
    sound.playPop();
    setLikedPosts(prev => {
      const isLiked = !prev[postId];
      setLikeCounts(c => ({
        ...c,
        [postId]: isLiked ? (c[postId] || 0) + 1 : Math.max(0, (c[postId] || 1) - 1),
      }));
      return { ...prev, [postId]: isLiked };
    });
  };

  const handleCopyLink = (post: DepartmentBuzzPost) => {
    sound.playClick();
    navigator.clipboard?.writeText?.(window.location.href);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filter posts based on activeTab and activeTag
  const filteredPosts = DEPARTMENT_BUZZ_POSTS.filter(post => {
    if (activeTag && !post.hashtags.some(tag => tag.toLowerCase() === activeTag.toLowerCase())) {
      return false;
    }

    if (activeTab === 'all') return true;
    if (activeTab === 'linkedin') return post.platform === 'linkedin';
    if (activeTab === 'x') return post.platform === 'x';
    if (activeTab === 'instagram') return post.platform === 'instagram';
    if (activeTab === 'achievements') return post.targetSection === 'achievements' || post.badge?.includes('Prize') || post.badge?.includes('Grant');
    if (activeTab === 'campus') return post.targetSection === 'gallery' || post.targetSection === 'alumni' || post.badge?.includes('Campus');
    return true;
  });

  const getPlatformMeta = (platform: DepartmentBuzzPost['platform']) => {
    switch (platform) {
      case 'linkedin':
        return {
          name: 'LinkedIn',
          bg: 'bg-[#0A66C2]/10 dark:bg-[#0A66C2]/20',
          text: 'text-[#0A66C2] dark:text-[#70B5F9]',
          border: 'border-[#0A66C2]/30',
          iconText: 'in',
        };
      case 'x':
        return {
          name: 'X (Twitter)',
          bg: 'bg-black/5 dark:bg-white/10',
          text: 'text-[#1A1A1A] dark:text-[#F8FAFC]',
          border: 'border-black/20 dark:border-white/20',
          iconText: '𝕏',
        };
      case 'instagram':
        return {
          name: 'Instagram',
          bg: 'bg-gradient-to-tr from-amber-500/10 via-rose-500/10 to-purple-500/10 dark:from-amber-500/20 dark:via-rose-500/20 dark:to-purple-500/20',
          text: 'text-[#E1306C] dark:text-[#F472B6]',
          border: 'border-rose-500/30',
          iconText: 'IG',
        };
      default:
        return {
          name: 'Social',
          bg: 'bg-[#0A2647]/10 dark:bg-[#38BDF8]/15',
          text: 'text-[#0A2647] dark:text-[#38BDF8]',
          border: 'border-[#0A2647]/20',
          iconText: 'MZ',
        };
    }
  };

  return (
    <motion.section
      id="departmental-buzz"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="py-10 border-t border-[#E5E5E5] dark:border-[#1E293B]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#0A2647] dark:text-[#38BDF8] font-mono">
              ( Live Feeds &bull; Campus Pulse &bull; Student Milestones )
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] dark:text-[#F8FAFC] font-bold">
            Departmental Buzz &amp; Social Feeds
          </h2>
          <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-1 max-w-2xl font-sans leading-relaxed">
            Real-time dispatches, hackathon podiums, hill-terrain research trials, and vibrant student community updates from Tanhril campus.
          </p>
        </div>

        {/* View full gallery CTA */}
        <button
          onClick={() => {
            sound.playClick();
            onNavigate('gallery');
          }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E5E5E5] dark:border-[#1E293B] bg-white dark:bg-[#131E32] text-xs font-mono text-[#0A2647] dark:text-[#38BDF8] hover:border-[#0A2647] dark:hover:border-[#38BDF8] transition-all cursor-pointer shadow-2xs group"
        >
          <span>Open Full Campus Gallery</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Filter Tabs & Hashtag Badges Strip */}
      <div className="space-y-3 mb-6">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setActiveTab(tab.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                activeTab === tab.id
                  ? 'bg-[#0A2647] text-white border-[#0A2647] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:border-[#38BDF8] shadow-xs'
                  : 'bg-white dark:bg-[#131E32] text-[#666] dark:text-[#94A3B8] border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Trending Hashtag Quick Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px] font-mono">
          <span className="text-[#888] dark:text-[#64748B] flex items-center gap-1 flex-shrink-0 mr-1">
            <Hash className="w-3 h-3 text-[#0A2647] dark:text-[#38BDF8]" />
            <span>Trending:</span>
          </span>

          {activeTag && (
            <button
              onClick={() => {
                sound.playClick();
                setActiveTag(null);
              }}
              className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>Clear: {activeTag}</span>
              <CloseIcon className="w-3 h-3" />
            </button>
          )}

          {popularTags.map((tag) => {
            const isSelected = activeTag?.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                onClick={() => {
                  sound.playClick();
                  setActiveTag(isSelected ? null : tag);
                }}
                className={`px-2.5 py-0.5 rounded-full whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#0A2647] text-white border-[#0A2647] dark:bg-[#38BDF8] dark:text-[#0B1120]'
                    : 'bg-[#F8F9FA] dark:bg-[#0B1120] text-[#555] dark:text-[#94A3B8] border-[#E5E5E5] dark:border-[#334155] hover:border-[#0A2647]/40 dark:hover:border-[#38BDF8]/40'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Layout of Social Media Cards */}
      {filteredPosts.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#131E32] rounded-2xl border border-[#E5E5E5] dark:border-[#1E293B]">
          <p className="text-sm font-mono text-[#666] dark:text-[#94A3B8]">
            No posts found for this filter combination.
          </p>
          <button
            onClick={() => {
              setActiveTab('all');
              setActiveTag(null);
            }}
            className="mt-3 text-xs font-mono font-bold text-[#0A2647] dark:text-[#38BDF8] underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post, index) => {
            const meta = getPlatformMeta(post.platform);
            const isLiked = !!likedPosts[post.id];
            const currentLikes = likeCounts[post.id] ?? post.stats.likes;
            const isCopied = copiedId === post.id;

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card-pop bg-white dark:bg-[#131E32] rounded-2xl border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50 shadow-xs flex flex-col justify-between overflow-hidden transition-all duration-300 group"
              >
                <div>
                  {/* Card Header: Author Profile & Platform Pill */}
                  <div className="p-4 sm:p-5 pb-3 flex items-start justify-between gap-3 border-b border-[#F0F0F0] dark:border-[#1E293B]/70">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-[#E5E5E5] dark:border-[#334155] bg-[#F8F9FA] dark:bg-[#0B1120] flex-shrink-0">
                        <img
                          src={post.authorAvatar}
                          alt={post.authorName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-serif italic font-bold text-xs sm:text-sm text-[#1A1A1A] dark:text-[#F8FAFC] truncate">
                            {post.authorName}
                          </span>
                          {post.verified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0A2647] dark:text-[#38BDF8] flex-shrink-0" />
                          )}
                        </div>
                        <span className="text-[11px] font-mono text-[#888] dark:text-[#64748B] block truncate">
                          {post.authorHandle} &bull; {post.timeAgo}
                        </span>
                      </div>
                    </div>

                    {/* Platform Tag Badge */}
                    <div className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold flex-shrink-0 ${meta.bg} ${meta.text} ${meta.border}`}>
                      {meta.name}
                    </div>
                  </div>

                  {/* Card Content & Badge */}
                  <div className="p-4 sm:p-5 pt-3.5 space-y-3">
                    {post.badge && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#0A2647]/5 dark:bg-[#38BDF8]/10 text-[#0A2647] dark:text-[#38BDF8] text-[10px] font-mono font-bold border border-[#0A2647]/15 dark:border-[#38BDF8]/20">
                        <Sparkles className="w-3 h-3" />
                        <span>{post.badge}</span>
                      </div>
                    )}

                    <p className="text-xs sm:text-[13px] text-[#333] dark:text-[#E2E8F0] leading-relaxed font-sans font-normal">
                      {post.content}
                    </p>

                    {/* Hashtags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.hashtags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            sound.playClick();
                            setActiveTag(activeTag === tag ? null : tag);
                          }}
                          className="text-[11px] font-mono text-[#0A2647] dark:text-[#38BDF8] hover:underline cursor-pointer"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    {/* Optional Post Media Attachment with Hover Zoom */}
                    {post.image && (
                      <div 
                        onClick={() => {
                          sound.playClick();
                          if (onOpenLightbox) {
                            onOpenLightbox({
                              title: post.authorName,
                              image: post.image!,
                              caption: post.content,
                            });
                          } else {
                            setSelectedBuzzPost(post);
                          }
                        }}
                        className="relative mt-3 rounded-xl overflow-hidden border border-[#E5E5E5] dark:border-[#334155] bg-[#F0F4F8] dark:bg-[#0B1120] aspect-video sm:aspect-16/10 cursor-pointer group/img"
                      >
                        <img
                          src={post.image}
                          alt={post.authorName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="p-2 rounded-full bg-white/90 dark:bg-[#131E32]/90 text-[#1A1A1A] dark:text-white shadow-md">
                            <Maximize2 className="w-4 h-4" />
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[9px] font-mono">
                          {post.date}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Social Actions (Like, Comment, Share, Navigate) */}
                <div className="p-4 sm:p-5 pt-3 border-t border-[#F0F0F0] dark:border-[#1E293B]/70 bg-[#FAFAFA] dark:bg-[#0E1726]/60 flex items-center justify-between text-xs font-mono">
                  {/* Left: Like & Comment Stats */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleLike(post.id)}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-colors cursor-pointer ${
                        isLiked 
                          ? 'text-rose-500 dark:text-rose-400 font-bold bg-rose-50 dark:bg-rose-950/40' 
                          : 'text-[#666] dark:text-[#94A3B8] hover:text-rose-500 dark:hover:text-rose-400'
                      }`}
                      aria-label="Like post"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                      <span className="text-[11px]">{currentLikes}</span>
                    </button>

                    <div className="flex items-center gap-1.5 text-[#666] dark:text-[#94A3B8]">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span className="text-[11px]">{post.stats.comments}</span>
                    </div>

                    <button
                      onClick={() => handleCopyLink(post)}
                      className="text-[#666] dark:text-[#94A3B8] hover:text-[#0A2647] dark:hover:text-[#38BDF8] transition-colors p-1 rounded cursor-pointer"
                      title="Copy Share Link"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Right: Section Jump Navigation Link */}
                  {post.targetSection && (
                    <button
                      onClick={() => {
                        sound.playClick();
                        onNavigate(post.targetSection!);
                      }}
                      className="text-[11px] font-bold text-[#0A2647] dark:text-[#38BDF8] flex items-center gap-1 hover:underline cursor-pointer group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Fallback Image Zoom Modal if Lightbox not passed */}
      <AnimatePresence>
        {selectedBuzzPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBuzzPost(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#131E32] rounded-2xl max-w-2xl w-full overflow-hidden border border-[#E5E5E5] dark:border-[#1E293B] shadow-2xl"
            >
              <div className="p-4 border-b border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#F8FAFC]">
                    {selectedBuzzPost.authorName}
                  </span>
                  <span className="text-[11px] font-mono text-[#888] dark:text-[#64748B]">
                    &bull; {selectedBuzzPost.date}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedBuzzPost(null)}
                  className="p-1 rounded-full text-[#888] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {selectedBuzzPost.image && (
                <div className="max-h-[60vh] overflow-hidden bg-black flex items-center justify-center">
                  <img
                    src={selectedBuzzPost.image}
                    alt={selectedBuzzPost.authorName}
                    referrerPolicy="no-referrer"
                    className="max-h-[60vh] w-auto object-contain"
                  />
                </div>
              )}

              <div className="p-4 sm:p-5">
                <p className="text-xs sm:text-sm text-[#333] dark:text-[#E2E8F0] leading-relaxed font-sans mb-3">
                  {selectedBuzzPost.content}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {selectedBuzzPost.hashtags.map((h) => (
                      <span key={h} className="text-[11px] font-mono text-[#0A2647] dark:text-[#38BDF8]">
                        {h}
                      </span>
                    ))}
                  </div>
                  {selectedBuzzPost.targetSection && (
                    <button
                      onClick={() => {
                        const target = selectedBuzzPost.targetSection!;
                        setSelectedBuzzPost(null);
                        onNavigate(target);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] text-xs font-bold font-mono flex items-center gap-1 cursor-pointer"
                    >
                      <span>Go to Section</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
