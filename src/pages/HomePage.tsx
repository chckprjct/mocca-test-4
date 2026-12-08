import { Heading, Body, Button } from '../core/ui';

// Home page (design/pan-de-luna-home-page-wireframe-2.svg): full-viewport hero with a frosted overlay that holds
// the name, tagline, intro text and the call to action. No separate intro section below the hero.

export default function HomePage() {
  return (
    <section className="relative min-h-screen bg-accent flex items-center justify-center px-token-md py-token-lg">
      <span className="absolute bottom-4 left-4 font-body text-sm text-app-text opacity-70">Placeholder: hero image</span>
      <div className="bg-bg/70 backdrop-blur-md rounded-token shadow-token p-token-lg max-w-xl w-full flex flex-col items-center gap-token-md text-center">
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
