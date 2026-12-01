/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** public id of the Spotify app; see .env.example */
  readonly VITE_SPOTIFY_CLIENT_ID?: string;
  readonly VITE_SPOTIFY_REDIRECT_URI?: string;
  /** test stand-ins, ignored in a production build */
  readonly VITE_SPOTIFY_ACCOUNTS_URL?: string;
  readonly VITE_SPOTIFY_API_URL?: string;
  readonly VITE_SPOTIFY_SDK_URL?: string;
}
