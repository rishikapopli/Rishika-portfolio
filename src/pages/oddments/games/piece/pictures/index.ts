import type { Picture } from './kit';
import { EVERYDAY, PLACES } from './objects';
import { NATURE, FOOD } from './garden';
import { ART, CURIOS } from './curios';

export type { Picture };
export interface Drawer { id: string; numeral: string; name: string; note: string; pictures: Picture[] }

/** The cabinet. Add a picture to a drawer and it appears in the gallery and the puzzle. */
export const DRAWERS: Drawer[] = [
  { id: 'everyday', numeral: 'I', name: 'Everyday objects', note: 'Things within reach.', pictures: EVERYDAY },
  { id: 'places', numeral: 'II', name: 'Architecture & places', note: 'Roofs, towers and crossings.', pictures: PLACES },
  { id: 'nature', numeral: 'III', name: 'Nature & flowers', note: 'Pressed, potted and growing.', pictures: NATURE },
  { id: 'food', numeral: 'IV', name: 'Food & desserts', note: 'Best eaten in order.', pictures: FOOD },
  { id: 'art', numeral: 'V', name: 'Art & illustrations', note: 'Glass, paper and print.', pictures: ART },
  { id: 'curios', numeral: 'VI', name: 'Toys, gadgets & curiosities', note: 'Objects with a little mechanism.', pictures: CURIOS },
];
export const PICTURES: Picture[] = DRAWERS.flatMap((d) => d.pictures);
