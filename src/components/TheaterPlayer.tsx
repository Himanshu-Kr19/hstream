import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import Hls from 'hls.js';
import {
  AlertTriangle,
  Heart,
  Maximize2,
  Minimize2,
  Monitor,
  RefreshCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Channel } from '../types/channel';
import { buildYouTubeEmbedUrl } from '../utils/streamHelpers';
import { ChannelBadge } from './ChannelBadge';

interface TheaterPlayerProps {
  channel: Channel;
  isFavorite: boolean;
  favoriteHotkey: number | null;
  onToggleFavorite: (channelId: string) => void;
  muted: boolean;
  onMutedChange: (muted: boolean) => void;
  isTheaterMode: boolean;
  onToggleTheaterMode: () => void;
  playerContainerRef: RefObject<HTMLDivElement | null>;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function TheaterPlayer({
  channel,
  isFavorite,
  favoriteHotkey,
  onToggleFavorite,
  muted,
  onMutedChange,
  isTheaterMode,
  onToggleTheaterMode,
  playerContainerRef,
  isFullscreen,
  onToggleFullscreen,
}: TheaterPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const [streamState, setStreamState] = useState<'loading' | 'playing' | 'offline'>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [autoplayMutedHint, setAutoplayMutedHint] = useState(false);

  // Reset status when switching channels or retrying
  useEffect(() => {
    setStreamState('loading');
    setErrorMessage('');
    setAutoplayMutedHint(false);
  }, [channel.id, retryToken]);

  // HLS playback lifecycle
  useEffect(() => {
    if (channel.type !== 'hls') return;

    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let recoveredNetworkError = false;
    let cancelled = false;

    const attemptAutoPlay = async () => {
      try {
        video.muted = muted;
        await video.play();
        if (!cancelled) setStreamState('playing');
      } catch {
        // Browsers often block unmuted autoplay; retry muted cleanly
        try {
          video.muted = true;
          onMutedChange(true);
          await video.play();
          if (!cancelled) {
            setAutoplayMutedHint(true);
            setStreamState('playing');
          }
        } catch {
          if (!cancelled) setStreamState('playing');
        }
      }
    };

    const handlePlaying = () => {
      if (!cancelled) setStreamState('playing');
    };

    const handleVideoError = () => {
      if (!cancelled) {
        setStreamState('offline');
        setErrorMessage('This stream appears temporarily offline or blocked by the broadcaster.');
      }
    };

    video.addEventListener('playing', handlePlaying);
    video.addEventListener('error', handleVideoError);

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        // Keep RAM usage small on 4 GB Linux TV machines
        maxBufferLength: 15,
        maxMaxBufferLength: 30,
        backBufferLength: 15,
      });

      hls.loadSource(channel.sourceUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (!cancelled) {
          void attemptAutoPlay();
        }
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal || cancelled) return;

        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && !recoveredNetworkError) {
          recoveredNetworkError = true;
          hls?.startLoad();
          return;
        }

        hls?.destroy();
        setStreamState('offline');
        setErrorMessage(
          data.type === Hls.ErrorTypes.NETWORK_ERROR
            ? 'Unable to reach the live HLS feed. It may be temporarily offline.'
            : 'Playback error occurred while decoding this live stream.'
        );
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = channel.sourceUrl;
      const onLoadedMetadata = () => {
        if (!cancelled) void attemptAutoPlay();
      };
      video.addEventListener('loadedmetadata', onLoadedMetadata, { once: true });
    } else {
      setStreamState('offline');
      setErrorMessage('HLS playback is not supported in this browser.');
    }

    return () => {
      cancelled = true;
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('error', handleVideoError);
      if (hls) {
        hls.destroy();
      } else {
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [channel.id, channel.sourceUrl, channel.type, retryToken]);

  // Keep <video> mute state synced without rebuilding HLS instance
  useEffect(() => {
    if (channel.type === 'hls' && videoRef.current) {
      videoRef.current.muted = muted;
      if (!muted) setAutoplayMutedHint(false);
    }
  }, [channel.type, muted]);

  // Keep YouTube embed mute state synced via YouTube IFrame API postMessage
  useEffect(() => {
    if (channel.type !== 'youtube' || !iframeRef.current?.contentWindow) return;
    const cmd = muted ? 'mute' : 'unMute';
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func: cmd, args: [] }),
      '*'
    );
  }, [channel.type, muted]);

  // Only re-build embed src when channel or retryToken changes (not on mute toggle)
  const youtubeEmbedSrc = useMemo(() => {
    if (channel.type !== 'youtube') return '';
    return buildYouTubeEmbedUrl(channel.sourceUrl, muted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel.id, channel.sourceUrl, channel.type, retryToken]);

  const handleRetry = () => {
    setRetryToken((prev) => prev + 1);
  };

  return (
    <section
      aria-label="Live TV Player"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#111827]/90 dark:shadow-2xl dark:shadow-black/40"
    >
      {/* 16:9 Stage */}
      <div
        ref={playerContainerRef}
        className="relative aspect-video w-full bg-black"
      >
        {channel.type === 'youtube' ? (
          <iframe
            ref={iframeRef}
            key={`${channel.id}-${retryToken}`}
            src={youtubeEmbedSrc}
            title={`${channel.name} Live Stream`}
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setStreamState('playing')}
          />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-contain"
            controls
            playsInline
            autoPlay
            muted={muted}
          />
        )}

        {/* Muted autoplay helper pill */}
        {channel.type === 'hls' && autoplayMutedHint && muted && streamState !== 'offline' && (
          <button
            type="button"
            onClick={() => onMutedChange(false)}
            className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/20 hover:bg-black/90"
          >
            <VolumeX className="h-3.5 w-3.5 text-amber-400" />
            <span>Autoplay muted — Click to unmute (M)</span>
          </button>
        )}

        {/* Friendly Offline / Retry Overlay */}
        {streamState === 'offline' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F19]/92 p-6 text-center text-white">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold">Stream Temporarily Unavailable</h2>
            <p className="mt-1 max-w-md text-sm text-slate-300">
              {errorMessage || `${channel.name} could not be loaded right now.`}
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 hover:bg-sky-400 active:scale-95"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Retry Stream</span>
            </button>
          </div>
        )}
      </div>

      {/* Active Channel Metadata & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 dark:border-white/10 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <ChannelBadge
            logoText={channel.logoText}
            accentColor={channel.accentColor}
            size="lg"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {channel.name}
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-bold tracking-wide text-rose-600 ring-1 ring-rose-500/30 dark:text-rose-400">
                <span className="relative flex h-2 w-2">
                  <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-rose-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
                LIVE
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200">
                {channel.category}
              </span>
              <span>{channel.language}</span>
              <span aria-hidden="true">•</span>
              <span>{channel.type === 'youtube' ? 'YouTube Live' : 'Public HLS'}</span>
            </div>
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleFavorite(channel.id)}
            aria-pressed={isFavorite}
            title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
              isFavorite
                ? 'border-rose-500/40 bg-rose-500/15 text-rose-600 dark:text-rose-300'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
            {favoriteHotkey !== null && (
              <kbd className="rounded bg-black/10 px-1 py-0.5 text-[10px] dark:bg-white/15">
                {favoriteHotkey}
              </kbd>
            )}
          </button>

          <button
            type="button"
            onClick={() => onMutedChange(!muted)}
            aria-pressed={muted}
            title="Toggle Mute (M)"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 sm:text-sm"
          >
            {muted ? <VolumeX className="h-4 w-4 text-amber-500" /> : <Volume2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{muted ? 'Unmute' : 'Mute'}</span>
            <kbd className="hidden rounded bg-black/10 px-1 py-0.5 text-[10px] dark:bg-white/15 md:inline">
              M
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheaterMode}
            aria-pressed={isTheaterMode}
            title="Toggle Theater View"
            className={`hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 lg:inline-flex sm:text-sm ${
              isTheaterMode
                ? 'border-sky-500/40 bg-sky-500/15 text-sky-600 dark:text-sky-300'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10'
            }`}
          >
            <Monitor className="h-4 w-4" />
            <span>Theater</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title="Toggle Fullscreen (F)"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-sky-400 sm:text-sm"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
            <kbd className="hidden rounded bg-white/20 px-1 py-0.5 text-[10px] md:inline">F</kbd>
          </button>
        </div>
      </div>
    </section>
  );
}
