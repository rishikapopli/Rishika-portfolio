/** The chapters a visitor can travel to, in the order of the magazine. */
export type Dest = 'home' | 'about' | 'projects' | 'skills' | 'beyond' | 'oddments' | 'resume' | 'contact';

export const CHAPTER: Record<Dest, { no: string; title: string; kicker?: string }> = {
  home: { no: '', title: 'Rishika Popli', kicker: 'Personal archive · Vol. 01' }, // the cover: no chapter number
  projects: { no: '01', title: 'Things I’ve built' },
  about: { no: '02', title: 'Getting to know me' },
  skills: { no: '03', title: 'The tools I reach for' },
  beyond: { no: '04', title: 'Beyond the classroom' },
  oddments: { no: '05', title: 'The unexpected' },
  resume: { no: '06', title: 'The experience so far' },
  contact: { no: '07', title: 'Let’s connect' },
};

type Go = (dest: Dest) => void;
let handler: Go | null = null;

/** The transition component registers itself here, so any link can ask for a passage. */
export const registerTransition = (go: Go) => {
  handler = go;
  return () => { if (handler === go) handler = null; };
};

/** Travel to a chapter with the page transition. Returns false if no transition is mounted. */
export function goTo(dest: Dest): boolean {
  if (!handler) return false;
  handler(dest);
  return true;
}

export const isDest = (id: string): id is Dest => id in CHAPTER;
