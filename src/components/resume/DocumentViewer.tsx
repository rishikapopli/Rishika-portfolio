import PdfPages from './PdfPages';

/** The space held for the document: printer's crop marks around where the page will be. Not a mock-up. */
function Reserved() {
  return (
    <div className="rs-view">
      <div className="rs-reserved">
        <i /><i /><i /><i />
        <p className="rs-reserved__label mono">Reserved for the resume</p>
        <p className="rs-reserved__big">Not yet filed.</p>
        <p className="rs-reserved__small">The document will be shown here, page for page, once the PDF is added.</p>
      </div>
    </div>
  );
}

export default function DocumentViewer({ pdf, onPages }: { pdf: string | null; onPages: (n: number) => void }) {
  return pdf ? <PdfPages key={pdf} url={pdf} onPages={onPages} /> : <Reserved />;
}
