import { useRef } from 'react';
import { CONTACT_COPY as COPY } from '../../data/contact';
import { useEditorialReveal } from '../../hooks/useEditorialReveal';
import Letter from './Letter';
import SocialDirectory from './SocialDirectory';
import ContactForm from './ContactForm';
import Stamp from './Stamp';
import '../../styles/closing.css';
import '../../styles/contact.css';

/** Chapter 07 of the continuous scroll: "The Correspondence Desk". */
export default function ContactSection() {
  const root = useRef<HTMLElement>(null);
  useEditorialReveal(root);
  return (
    <section id="contact" ref={root} className="ct" aria-labelledby="ct-title">
      <div className="ct__wrap">
        <p className="ct__label mono"><span>{COPY.label}</span><span aria-hidden="true">Page 07</span></p>

        <div className="ct-open">
          <div className="ct-open__words">
            <h2 id="ct-title" className="ct-open__title" data-lines data-focus tabIndex={-1}>
              <span className="c-ln"><span data-ln>{COPY.title}</span>{' '}</span>
              <span className="c-ln ct-open__it"><span data-ln>{COPY.titleItalic}</span></span>
            </h2>
            <p className="ct-open__lede" data-rise>{COPY.lede}</p>
            <p className="ct-open__avail mono" data-rise><i aria-hidden="true" />{COPY.availability}</p>
          </div>
          <div className="ct-open__desk" data-rise>
            <p className="ct-open__hand">
              {COPY.annotation}
              <svg viewBox="0 0 60 50" aria-hidden="true"><path d="M6 4C40 2 52 18 40 42M40 42l-2-13M40 42l11-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </p>
            <Letter />
          </div>
        </div>

        <div className="ct-else">
          <header data-rise>
            <p className="mono ct-else__n">Directory · 002</p>
            <h3>{COPY.elsewhere}</h3>
          </header>
          <SocialDirectory />
        </div>

        <div className="ct-write">
          <header className="ct-write__aside" data-rise>
            <p className="mono ct-else__n">Stationery · 003</p>
            <h3>{COPY.formTitle}</h3>
            <p>{COPY.formIntro}</p>
            <div className="ct-write__stamps" aria-hidden="true">
              <Stamp tone="butter" value="POST" />
              <Stamp tone="lav" value="NOTE" />
            </div>
          </header>
          <div className="ct-write__sheet" data-rise>
            <svg className="ct-write__clip" viewBox="0 0 34 96" aria-hidden="true"><path d="M9 30V74a8 8 0 0 0 16 0V16a12 12 0 0 0-24 0V70" fill="none" strokeWidth="2.6" strokeLinecap="round" /></svg>
            <img className="ct-rp" src="/images/rp-emblem-bold.webp" alt="" width={96} height={96} loading="lazy" aria-hidden="true" />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
