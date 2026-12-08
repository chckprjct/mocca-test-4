// AVAILABLE TOKEN CLASSES (use these in page components):
// bg-bg        — cream background #FDF6EC
// bg-primary   — terracotta #C0613A
// bg-accent    — warm sand #E8C99A
// text-app-text — dark brown #3B1F0E
// text-primary — terracotta
// text-bg      — cream (on dark bg)
// font-heading — Playfair Display
// font-body    — Lato
// rounded-token
// shadow-token
// p-token-sm   p-token-md   p-token-lg
// spacing: gap-token-sm  gap-token-md  gap-token-lg
//
// Each component carries its token classes as ONE literal className string, so the design test can read
// them. Pages do not pass extra classes; a new look is added here, in the styling door.

import tokens from '../../styles/tokens.json';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export { tokens };

interface Props { children: ReactNode; }

export function Heading({ children }: Props) {
  return <h2 className="font-heading text-app-text text-2xl font-bold">{children}</h2>;
}

export function Body({ children }: Props) {
  return <p className="font-body text-app-text text-base">{children}</p>;
}

export function Button({ children, ...rest }: Props & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>) {
  return (
    <button
      className="font-body bg-primary text-bg rounded-token shadow-token px-token-md py-token-sm focus:outline-2 focus:outline-offset-2 focus:outline-primary hover:opacity-90 transition-opacity"
      {...rest}
    >
      {children}
    </button>
  );
}

export function NavLink({ children, href }: Props & { href: string }) {
  return (
    <a
      href={href}
      className="font-body text-primary underline-offset-4 hover:underline focus:outline-2 focus:outline-offset-2 focus:outline-primary"
    >
      {children}
    </a>
  );
}

export function PageWrapper({ children }: Props) {
  return <div className="bg-bg min-h-screen font-body text-app-text p-token-lg">{children}</div>;
}
