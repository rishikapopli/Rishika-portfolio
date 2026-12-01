/*
 * Spotify app settings. The Client ID comes from .env.local (see .env.example). It is not a
 * secret: sign-in uses PKCE, so there is no Client Secret anywhere in this site.
 */
export const CLIENT_ID = (import.meta.env.VITE_SPOTIFY_CLIENT_ID ?? '').trim();

/*
 * A local stand-in for Spotify can be used for testing, by the development server only. Each
 * setting is named in full behind DEV so that a production build leaves it out altogether.
 */
export const ACCOUNTS = (import.meta.env.DEV && import.meta.env.VITE_SPOTIFY_ACCOUNTS_URL) || 'https://accounts.spotify.com';
export const API = (import.meta.env.DEV && import.meta.env.VITE_SPOTIFY_API_URL) || 'https://api.spotify.com/v1';
export const SDK_URL = (import.meta.env.DEV && import.meta.env.VITE_SPOTIFY_SDK_URL) || 'https://sdk.scdn.co/spotify-player.js';

export const SCOPES = [
  'playlist-read-private', // read the playlist's songs
  'streaming', // play in this browser (Premium)
  'user-read-email', // asked for by the browser player
  'user-read-private', // asked for by the browser player
  'user-read-playback-state', // show what is playing, and where
  'user-modify-playback-state', // play, pause, skip, seek, change device (Premium)
];

/** Must match, character for character, a Redirect URI listed in the Spotify app. */
export const redirectUri = () => import.meta.env.VITE_SPOTIFY_REDIRECT_URI?.trim() || `${window.location.origin}${window.location.pathname}`;
