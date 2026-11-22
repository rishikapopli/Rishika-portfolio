export const EASING = {
  page: [0.65, 0, 0.15, 1] as const,
  settle: [0.2, 0.8, 0.2, 1] as const,
  pop: [0.3, 1.4, 0.5, 1] as const,
  swell: [0.4, 0, 0.2, 1] as const,
  pen: [0.5, 0, 0.5, 1] as const,
};

export const DURATION = {
  page: 0.9,
  settle: 0.6,
  pop: 0.5,
  swell: 0.35,
  pen: 0.7,
} as const;

export function cubicBezierCSS(token: keyof typeof EASING): string {
  const [a, b, c, d] = EASING[token];
  return `cubic-bezier(${a}, ${b}, ${c}, ${d})`;
}
