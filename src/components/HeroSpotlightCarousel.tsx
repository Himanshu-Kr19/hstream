import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Play } from 'lucide-react';
import type { Channel, ChannelCategory } from '../types/channel';
import { ChannelBadge } from './ChannelBadge';

interface HeroSpotlightCarouselProps {
  featuredChannels: Channel[];
  favorites: string[];
  onSelectChannel: (channel: Channel) => void;
  onViewCategory: (category: ChannelCategory, channel: Channel) => void;
  onToggleFavorite: (channelId: string) => void;
}

const CATEGORY_TAGLINES: Record<ChannelCategory, string> = {
  News: 'Breaking headlines, live debates & 24/7 national bulletins',
  'Devotional & Spiritual': 'Live temple darshans, aartis, bhajans & spiritual discourses',
  Music: 'Non-stop Bollywood hits, evergreen melodies & chartbusters',
  'Entertainment & Movies': 'Classic serials, regional Doordarshan & blockbuster cinema',
  'Kids & Education': 'Animated rhymes, learning programs & rural knowledge TV',
  'Sports & Infotainment': 'Live sporting action, science documentaries & culture',
};

export function HeroSpotlightCarousel({
  featuredChannels,
  favorites,
  onSelectChannel,
  onViewCategory,
  onToggleFavorite,
}: HeroSpotlightCarouselProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const scrollToSlide = useCallback(
    (index: number) => {
      if (featuredChannels.length === 0) return;
      const bounded = ((index % featuredChannels.length) + featuredChannels.length) % featuredChannels.length;
      const track = trackRef.current;
      const slide = slideRefs.current[bounded];
      if (track && slide) {
        const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
        track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
      setActiveIndex(bounded);
    },
    [featuredChannels.length]
  );

  // Pause auto-advance when the carousel is scrolled out of the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track which spotlight tile is closest to the horizontal center of the track
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Number.POSITIVE_INFINITY;

        slideRefs.current.forEach((el, idx) => {
          if (!el) return;
          const elCenter = el.offsetLeft + el.offsetWidth / 2;
          const dist = Math.abs(elCenter - trackCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
      });
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', handleScroll);
    };
  }, [featuredChannels.length]);

  // Gentle auto-advance only while visible and not hovered/focused
  useEffect(() => {
    if (isPaused || !isInView || featuredChannels.length <= 1) return;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [activeIndex, featuredChannels.length, isInView, isPaused, scrollToSlide]);

  if (featuredChannels.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Featured live channels by category"
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            Featured Live Now
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Slide across top live channels from every category
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label="Previous featured channel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/15"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label="Next featured channel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/15"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Spotlight Track */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {featuredChannels.map((channel, idx) => {
          const isFav = favorites.includes(channel.id);
          return (
            <div
              key={channel.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="relative w-[88%] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/15 bg-[#0F172A] text-white shadow-xl sm:w-[76%] lg:w-[66%] xl:w-[58%]"
              style={{
                backgroundImage: `radial-gradient(circle at 85% 20%, ${channel.accentColor}55 0%, transparent 52%), linear-gradient(125deg, ${channel.accentColor}40 0%, #0F172A 55%, #070B14 100%)`,
              }}
            >
              <div className="relative flex min-h-[250px] flex-col justify-between gap-6 p-5 sm:min-h-[290px] sm:p-8">
                {/* Top Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                      {channel.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-400/35">
                      <span className="relative flex h-2 w-2">
                        <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-rose-400" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                      </span>
                      Live
                    </span>
                    <span className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10">
                      {channel.type === 'hls' ? 'HLS Stream' : 'YouTube Live'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(channel.id)}
                    aria-label={
                      isFav
                        ? `Remove ${channel.name} from favorites`
                        : `Add ${channel.name} to favorites`
                    }
                    aria-pressed={isFav}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                      isFav
                        ? 'border-rose-400/50 bg-rose-500/25 text-rose-300'
                        : 'border-white/20 bg-black/30 text-white/80 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Main Spotlight Info + Actions */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                  <div className="flex items-start gap-4">
                    <ChannelBadge
                      logoText={channel.logoText}
                      accentColor={channel.accentColor}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        {channel.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-sky-200/90 sm:text-sm">
                        {channel.language} • {CATEGORY_TAGLINES[channel.category]}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      data-channel-card="true"
                      onClick={() => onSelectChannel(channel)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-slate-100 active:scale-[0.98]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Watch Live</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewCategory(channel.category, channel)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-sm"
                    >
                      <span>More {channel.category.split(' ')[0]}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category Dots / Quick Slide Jumpers */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        {featuredChannels.map((ch, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Slide to ${ch.category}: ${ch.name}`}
              aria-current={isCurrent ? 'true' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                isCurrent
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-slate-200/80 text-slate-600 hover:bg-slate-300/80 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/15'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isCurrent ? 'bg-white' : 'bg-slate-400 dark:bg-slate-500'
                }`}
              />
              <span>{ch.category}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
