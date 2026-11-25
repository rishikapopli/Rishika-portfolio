/*
 * BEYOND — all copy lives here.
 * [Square brackets] are placeholders: replace them, or delete the entry.
 * Nothing is invented: no placement, award, club, role, delegate position, programme or destination
 * has been written for you. To add a club, destination, hackathon etc., copy one object and edit it.
 * Photos: set `photo` (or `photos`) to a path such as '/images/beyond/club-1.webp'
 * (put the file in /public/images/beyond/). While it is null, a labelled placeholder is shown.
 */

export interface Photo { src: string | null; alt: string; label: string }
const shot = (label: string): Photo => ({ src: null, alt: label, label });

export const BEYOND_CHAPTERS = [
  { id: 'bd-code', n: '01', title: 'Beyond the Code', short: 'Code' },
  { id: 'bd-life', n: '02', title: 'A Life Outside the Screen', short: 'Life outside' },
  { id: 'bd-part', n: '03', title: 'Things I’ve Been Part Of', short: 'Part of' },
  { id: 'bd-voices', n: '04', title: 'People, Ideas & Perspectives', short: 'Perspectives' },
  { id: 'bd-places', n: '05', title: 'Places Along the Way', short: 'Places' },
] as const;

export const OPENING = {
  // this line is already on your site (home-content.ts); change it freely
  lede: 'Who I am outside of code editors: travel, debating rooms, late-night hackathons, and the quiet discoveries that shape how I see the world.',
  note: '[Add one or two sentences in your own voice about why this part of the portfolio matters to you.]',
  photo: shot('Add a portrait or a photograph that feels like you'),
  annotation: 'Fig. 04 · Beyond',
};

export interface Interest { id: string; k: string; note: string; photo: Photo }
export const LIFE: Interest[] = [
  { id: 'reading', k: 'Reading', note: '[What you read, and a book that stayed with you]', photo: shot('Reading photograph') },
  { id: 'photography', k: 'Photography', note: '[What you point your camera at]', photo: shot('Photography photograph') },
  { id: 'music', k: 'Music', note: '[What you listen to, or play]', photo: shot('Music photograph') },
  { id: 'sketching', k: 'Sketching', note: '[What you draw, and when]', photo: shot('Sketchbook photograph') },
  { id: 'creativity', k: 'Creativity', note: '[How you make things that are not code]', photo: shot('Creative work photograph') },
  { id: 'other', k: 'And more', note: '[Any other hobbies or explorations]', photo: shot('Another interest') },
];

export interface Hackathon {
  id: string; event: string; organiser: string; year: string; role: string;
  project: string; contribution: string; outcome: string; link: string; photo: Photo;
}
const hack = (i: number): Hackathon => ({
  id: `hack-${i}`, event: `[Hackathon or competition ${i}]`, organiser: '[Organiser]', year: '[Year]', role: '[Your role]',
  project: '[Project you built]', contribution: '[Your contribution to the team]',
  outcome: '[Verified outcome only. Leave empty if there is none]', link: '[Link, if any]', photo: shot('Team or project photograph'),
});
export const HACKATHONS: Hackathon[] = [hack(1), hack(2), hack(3)];

export interface Club {
  id: string; name: string; domain: string; role: string; year: string;
  activities: string; events: string; contributions: string; reflection: string; photos: Photo[];
}
const club = (i: number): Club => ({
  id: `club-${i}`, name: `[Club or society ${i}]`, domain: '[Domain]', role: '[Your role or position]', year: '[Years]',
  activities: '[Activities and responsibilities]', events: '[Events you organised or took part in]',
  contributions: '[Your contributions]', reflection: '[A personal reflection, in your own words.]',
  photos: [shot('Club photograph'), shot('Club event photograph')],
});
export const CLUBS: Club[] = [club(1), club(2), club(3), club(4)];

export interface Voice {
  id: string; mark: string; kind: string; event: string; year: string; role: string;
  detail: string; outcome: string; note: string;
}
const voice = (id: string, mark: string, kind: string, detailLabel: string): Voice => ({
  id, mark, kind, event: '[Conference or event name]', year: '[Year]', role: '[Your role or position]',
  detail: `[${detailLabel}]`, outcome: '[Verified outcome only]', note: '[What you learned from it]',
});
export const VOICES: Voice[] = [
  voice('mun', 'M', 'Model United Nations', 'Committee and country or portfolio'),
  voice('debating', 'D', 'Debating', 'Format and motion'),
  voice('speaking', 'S', 'Public speaking', 'Topic or occasion'),
];
export const VOICE_QUOTE = '[A real line from one of your own speeches goes here. Never an invented quotation.]';

export const EXCHANGE = {
  programme: '[Programme name]', host: '[Host organisation]', place: '[City, Country]', dates: '[Dates]',
  exposure: '[International exposure: who and what you met]',
  cross: '[Cross-cultural interactions you remember]',
  collab: '[What you built or learned together]',
  reflection: '[Your personal reflection on the exchange.]',
  photos: [shot('Exchange photograph 1'), shot('Exchange photograph 2'), shot('Exchange photograph 3')],
};

export interface Place {
  id: string; name: string; country: string; date: string; note: string; story: string; photo: Photo;
}
const place = (i: number): Place => ({
  id: `place-${i}`, name: `[Destination ${i}]`, country: '[Country]', date: '[Date]', note: '[Location annotation]',
  story: '[A short personal story or memory from this place. Add as many destinations as you like.]', photo: shot('Destination photograph'),
});
export const PLACES: Place[] = [place(1), place(2), place(3), place(4), place(5)];

export const CLOSING = {
  statement: '[One closing sentence, in your own words.]',
  next: 'Résumé',
  nextId: 'resume',
};
