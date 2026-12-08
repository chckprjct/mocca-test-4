import type { ReactNode } from 'react';
import { Body } from '../core/ui';

// Contact page (design/pan-de-luna-contact-page-wireframe.svg). Navbar and footer come from the shell in App.tsx.
// No form, no backend: purely informational.

function IconCircle({ children }: { children: ReactNode }) {
  return (
    <span className="bg-accent rounded-full w-10 h-10 shrink-0 flex items-center justify-center" aria-hidden="true">
      {children}
    </span>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="fill-primary w-5 h-5" aria-hidden="true" focusable="false">
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="fill-primary w-5 h-5" aria-hidden="true" focusable="false">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="fill-primary w-5 h-5" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5h-2v6l5 3 1-1.6-4-2.4V7z" />
    </svg>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <span className="font-body text-xs font-bold uppercase tracking-wide text-app-text opacity-70">{children}</span>;
}

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-accent/20 px-token-md py-token-lg flex flex-col items-center gap-token-sm text-center">
        <h1 className="font-heading text-app-text text-3xl font-bold">Come find us in the heart of Madrid.</h1>
        <Body>Placeholder: short welcome line for visitors</Body>
      </section>

      <div className="max-w-150 mx-auto w-full px-token-md py-token-lg flex flex-col gap-token-lg">
        <address className="not-italic bg-bg rounded-token shadow-token border border-accent">
          <ul className="divide-y divide-accent">
            <li className="flex items-center gap-token-md p-token-md">
              <IconCircle><PinIcon /></IconCircle>
              <div className="flex flex-col">
                <Label>Address</Label>
                <Body>Calle Mayor 10, Madrid</Body>
              </div>
            </li>
            <li className="flex items-center gap-token-md p-token-md">
              <IconCircle><PhoneIcon /></IconCircle>
              <div className="flex flex-col items-start">
                <Label>Phone</Label>
                <a
                  href="tel:600123456"
                  className="font-body text-base text-primary underline underline-offset-4 rounded-token focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  600 123 456
                </a>
              </div>
            </li>
            <li className="flex items-center gap-token-md p-token-md">
              <IconCircle><ClockIcon /></IconCircle>
              <div className="flex flex-col">
                <Label>Opening hours</Label>
                <Body>Mon–Sat 08:00–20:00</Body>
              </div>
            </li>
          </ul>
        </address>

        <div className="bg-accent/40 border-2 border-dashed border-accent rounded-token h-64 w-full flex items-center justify-center p-token-md text-center">
          <span className="font-body text-sm text-app-text opacity-80">Placeholder: map embed — Calle Mayor 10, Madrid</span>
        </div>
      </div>
    </div>
  );
}
