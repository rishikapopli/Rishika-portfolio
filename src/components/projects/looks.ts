/**
 * How each project is dressed in the mosaic and on the showcase: its colour, the way its name
 * is set, and where a long name breaks. A project added later takes the next of each in turn.
 */
export type Tint = 'plum' | 'periwinkle' | 'butter' | 'coral' | 'lavender' | 'pink' | 'ivory';
export type Face = 'poster' | 'column' | 'italic' | 'stack' | 'caps' | 'whisper' | 'duet';
export interface Look { tint: Tint; face: Face; parts: string[]; verbs?: string[] }

const LOOKS: Record<string, Look> = {
  oraya: { tint: 'plum', face: 'poster', parts: ['ORAYA'] },
  jurisai: { tint: 'periwinkle', face: 'column', parts: ['JurisAI'] },
  hireflow: { tint: 'butter', face: 'italic', parts: ['Hire', 'Flow'], verbs: ['Ask', 'Screen', 'Book'] },
  campusride: { tint: 'coral', face: 'stack', parts: ['Campus', 'Ride'], verbs: ['Offer', 'Find', 'Split'] },
  careermate: { tint: 'lavender', face: 'caps', parts: ['Career', 'Mate'] },
  lumerie: { tint: 'pink', face: 'whisper', parts: ['Lumerie'] },
  'folio-one': { tint: 'ivory', face: 'duet', parts: ['Folio', 'One'] },
};

const TINTS: Tint[] = ['periwinkle', 'butter', 'pink', 'lavender', 'coral', 'ivory'];
const FACES: Face[] = ['italic', 'stack', 'whisper', 'caps', 'duet'];

export function lookOf(slug: string, name: string, number: number): Look {
  return LOOKS[slug] ?? { tint: TINTS[number % TINTS.length], face: FACES[number % FACES.length], parts: name.split(' ') };
}
