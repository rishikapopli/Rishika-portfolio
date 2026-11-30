/*
 * Spotify's public oEmbed: the title and cover of one link. It needs no account or key.
 * https://developer.spotify.com/documentation/embeds/reference/oembed
 * Answers are kept in memory only, for as long as the page is open.
 */
import { useEffect, useState } from 'react';

export interface Cover {
  title: string;
  image: string;
}

const known = new Map<string, Cover>();
const asking = new Map<string, Promise<void>>();
const refused = new Set<string>();

function ask(url: string) {
  let pending = asking.get(url);
  if (!pending) {
    refused.delete(url);
    pending = fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { title?: string; thumbnail_url?: string }) => {
        known.set(url, { title: j.title ?? '', image: j.thumbnail_url ?? '' });
      })
      .catch(() => {
        asking.delete(url); // offline or refused: a later visit may ask again
        refused.add(url);
      });
    asking.set(url, pending);
  }
  return pending;
}

/**
 * Looks the links up a few at a time and re-renders as answers arrive. `pending` is true
 * while an answer is still expected.
 */
export function useCovers(urls: string[]) {
  const [, redraw] = useState(0);
  const key = urls.join(' ');

  useEffect(() => {
    let live = true;
    const queue = key ? key.split(' ').filter((u) => !known.has(u)) : [];
    const worker = async () => {
      for (let url = queue.shift(); url && live; url = queue.shift()) {
        await ask(url);
        if (live) redraw((n) => n + 1);
      }
    };
    for (let i = 0; i < 4; i++) void worker();
    return () => {
      live = false;
    };
  }, [key]);

  return {
    coverOf: (url: string) => known.get(url),
    pending: (url: string) => !known.has(url) && !refused.has(url),
  };
}
