/** small drawn marks for the places I can be found */
export default function SocialIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {id === 'linkedin' ? (
        <path fill="currentColor" d="M4 9h3.6v11H4zM5.8 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM10 9h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.1 0 3.9 2 3.9 4.8V20h-3.6v-5.8c0-1.4-.3-2.5-1.8-2.5s-1.9 1.1-1.9 2.6V20H10z" />
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M3 6h18v12H3z" /><path d="m3.5 6.5 8.5 7 8.5-7" /></g>
      )}
    </svg>
  );
}
