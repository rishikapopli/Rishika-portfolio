/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  AFTERHOURS · my audio files
 *
 *  ONLY add recordings you own or have permission to put on a public website:
 *  your own music, or music licensed for this. Buying or downloading a song, or
 *  saving it from Spotify, does NOT give that permission. Anyone visiting the
 *  site can download whatever is in public/audio/.
 *
 *  HOW TO ADD A SONG
 *    1. Copy the file into   public/audio/          (MP3, WAV, M4A/AAC, OGG…)
 *    2. Copy its cover into  public/audio/art/      (optional)
 *    3. Add one entry to the list below and save.
 *
 *  If the title and artist match a song already in the catalogue
 *  (spotify/music-library.txt), the file is attached to that song, which keeps
 *  its place, cover and Spotify link. Otherwise it is added as a new record.
 *
 *  Example (a pattern, not a real file):
 *
 *    {
 *      file: 'my-song.mp3',          // name inside public/audio/, or an https:// address
 *      title: 'My Song',
 *      artist: 'My Name',            // several artists: 'First; Second'
 *      album: 'My Album',            // optional
 *      artwork: 'my-album.jpg',      // optional: name inside public/audio/art/, or https://
 *      year: '2026',                 // optional
 *      spotify: '',                  // optional: a link, shown as "Open on Spotify"
 *    },
 * ─────────────────────────────────────────────────────────────────────────────
 */
export interface AudioEntry {
  file: string;
  title: string;
  artist: string;
  album?: string;
  artwork?: string;
  year?: string;
  spotify?: string;
}

export const AUDIO_LIBRARY: AudioEntry[] = [
  /*
   * Your playlist's songs. None has a licence that lets its recording be hosted here
   * (checked 1 December 2026), so every entry is switched off. When you hold permission for
   * one: put the file in public/audio/ under the name shown, then delete "// NN UNAVAILABLE ·".
   */
  // 01 UNAVAILABLE · { file: '01-on-the-floor.mp3', title: 'On The Floor', artist: 'Jennifer Lopez; Pitbull' },
  // 02 UNAVAILABLE · { file: '02-we-don-t-talk-anymore.mp3', title: "We Don't Talk Anymore (feat. Selena Gomez)", artist: 'Charlie Puth; Selena Gomez' },
  // 03 UNAVAILABLE · { file: '03-lovers.mp3', title: 'Lovers', artist: 'Anna of the North' },
  // 04 UNAVAILABLE · { file: '04-let-me-love-you.mp3', title: 'Let Me Love You', artist: 'DJ Snake; Justin Bieber' },
  // 05 UNAVAILABLE · { file: '05-senorita.mp3', title: 'Señorita', artist: 'Shawn Mendes; Camila Cabello' },
  // 06 UNAVAILABLE · { file: '06-starboy.mp3', title: 'Starboy', artist: 'The Weeknd; Daft Punk' },
  // 07 UNAVAILABLE · { file: '07-attention.mp3', title: 'Attention', artist: 'Charlie Puth' },
  // 08 UNAVAILABLE · { file: '08-one-of-the-girls.mp3', title: 'One Of The Girls (with JENNIE, Lily R…', artist: 'The Weeknd; JENNIE; Lily-Rose Depp' },
  // 09 UNAVAILABLE · { file: '09-blinding-lights.mp3', title: 'Blinding Lights', artist: 'The Weeknd' },
  // 10 UNAVAILABLE · { file: '10-die-for-you.mp3', title: 'Die For You', artist: 'The Weeknd' },
  // 11 UNAVAILABLE · { file: '11-timeless.mp3', title: 'Timeless (feat Playboi Carti)', artist: 'The Weeknd; Playboi Carti' },
  // 12 UNAVAILABLE · { file: '12-cry-for-me.mp3', title: 'Cry For Me', artist: 'The Weeknd' },
  // 13 UNAVAILABLE · { file: '13-vampire.mp3', title: 'vampire', artist: 'Olivia Rodrigo' },
  // 14 UNAVAILABLE · { file: '14-shape-of-you.mp3', title: 'Shape of You', artist: 'Ed Sheeran' },
  // 15 UNAVAILABLE · { file: '15-chahun-main-ya-naa.mp3', title: 'Chahun Main Ya Naa', artist: 'Palak Muchhal; Arijit Singh; Jeet Gannguli; Irshad Kamil' },
  // 16 UNAVAILABLE · { file: '16-deja-vu.mp3', title: 'deja vu', artist: 'Olivia Rodrigo' },
  // 17 UNAVAILABLE · { file: '17-drivers-license.mp3', title: 'drivers license', artist: 'Olivia Rodrigo' },
  // 18 UNAVAILABLE · { file: '18-back-to-friends.mp3', title: 'back to friends', artist: 'sombr' },
  // 19 UNAVAILABLE · { file: '19-jealousy-jealousy.mp3', title: 'jealousy, jealousy', artist: 'Olivia Rodrigo' },
  // 20 UNAVAILABLE · { file: '20-teenage-dream.mp3', title: 'Teenage Dream', artist: 'Stephen Dawes' },
  // 21 UNAVAILABLE · { file: '21-i-wanna-be-yours.mp3', title: 'I Wanna Be Yours', artist: 'Arctic Monkeys' },
];
