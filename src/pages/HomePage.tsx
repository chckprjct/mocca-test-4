import { Heading, Body, Button } from '../core/ui';

// Home page (design/pan-de-luna-home-page-wireframe-2.svg): full-bleed hero (about 70vh on a phone via the standard
// min-h-144 size, since the theme has no 70vh value; full screen from md up)
// with an inline SVG background and a frosted overlay that holds the name, tagline, intro text and the call to
// action. No separate intro section below the hero. Navbar and footer come from the shell in App.tsx.

function HeroBackground() {
  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      role="img"
      aria-label="Placeholder: hero image"
    >
      <rect width="160" height="90" className="fill-accent" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <section className="relative overflow-hidden min-h-144 md:min-h-screen flex items-center justify-center px-token-md py-token-lg">
      <HeroBackground />
      <span className="absolute bottom-4 left-4 font-body text-sm text-app-text opacity-70">Placeholder: hero image</span>
      <div className="relative bg-bg/70 backdrop-blur-md rounded-token shadow-token p-token-lg max-w-xl w-full flex flex-col items-center gap-token-md text-center">
        <Heading>Pan de Luna</Heading>
        <Body>Handmade bread, baked fresh every morning in the heart of Madrid</Body>
        <hr className="w-1/2 border-accent" />
        <Body>Placeholder: intro text — a short welcome paragraph about the bakery</Body>
        <Button type="button" onClick={() => { window.location.hash = '#breads'; }}>
          See Our Breads →
        </Button>
      </div>
    </section>
  );
}
