/** The chapters a visitor can travel to, in the order of the magazine. */
export type Dest = 'home' | 'about' | 'projects' | 'beyond' | 'oddments' | 'resume' | 'contact';

export const CHAPTER: Record<Dest, { no: string; title: string }> = {
  home: { no: '', title: '' }, // Home has no passage of its own
  about: { no: '01', title: 'Getting to know me' },
  projects: { no: '02', title: 'Things I’ve built' },
  beyond: { no: '03', title: 'Beyond the classroom' },
  oddments: { no: '04', title: 'The unexpected' },
  resume: { no: '05', title: 'The experience so far' },
  contact: { no: '06', title: 'Let’s connect' },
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
