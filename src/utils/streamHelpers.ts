import type { Channel } from '../types/channel';

/**
 * Builds a privacy-enhanced permanent YouTube Live embed URL from a channel's UC... stream URL.
 */
export function buildYouTubeEmbedUrl(sourceUrl: string, muted: boolean): string {
  try {
    const url = new URL(sourceUrl);
    const channelId = url.searchParams.get('channel');
    const host = url.hostname.includes('youtube-nocookie.com')
      ? 'https://www.youtube-nocookie.com'
      : 'https://www.youtube.com';

    const embedUrl = new URL(
      channelId ? `${host}/embed/live_stream` : sourceUrl
    );

    if (channelId) {
      embedUrl.searchParams.set('channel', channelId);
    }

    embedUrl.searchParams.set('autoplay', '1');
    embedUrl.searchParams.set('mute', muted ? '1' : '0');
    embedUrl.searchParams.set('enablejsapi', '1');
    embedUrl.searchParams.set('playsinline', '1');
    embedUrl.searchParams.set('rel', '0');
    embedUrl.searchParams.set('modestbranding', '1');
    embedUrl.searchParams.set('origin', window.location.origin);

    return embedUrl.toString();
  } catch {
    return sourceUrl;
  }
}

/**
 * Returns true if the current URL explicitly specifies a valid ?channel=<id> parameter.
 */
export function hasExplicitChannelUrlParam(channels: Channel[]): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlChannelId = params.get('channel')?.trim();
    return Boolean(urlChannelId && channels.some((ch) => ch.id === urlChannelId));
  } catch {
    return false;
  }
}

/**
 * Resolves the initial channel ID from ?channel=<id>, falling back to saved last-watched or first channel.
 */
export function getInitialChannelId(channels: Channel[], savedChannelId: string | null): string {
  if (channels.length === 0) return '';

  const params = new URLSearchParams(window.location.search);
  const urlChannelId = params.get('channel')?.trim();

  if (urlChannelId && channels.some((ch) => ch.id === urlChannelId)) {
    return urlChannelId;
  }

  if (savedChannelId && channels.some((ch) => ch.id === savedChannelId)) {
    return savedChannelId;
  }

  return channels[0].id;
}

/**
 * Updates ?channel=<id> in the browser URL without adding history clutter or reloading.
 */
export function syncChannelUrlParam(channelId: string): void {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get('channel') === channelId) return;
    url.searchParams.set('channel', channelId);
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API restrictions
  }
}

/**
 * Removes ?channel=<id> from the browser URL when returning to the Home screen.
 */
export function clearChannelUrlParam(): void {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('channel')) return;
    url.searchParams.delete('channel');
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API restrictions
  }
}
