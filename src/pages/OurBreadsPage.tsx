import { useState } from 'react';
import { Body } from '../core/ui';

// Our Breads page (design/pan-de-luna-our-breads-page-wireframe.svg and -wireframe-2.svg).
// Navbar and footer come from the shell in App.tsx, so this page returns only the header and the card grid.
// Grid: 1 column, 2 from sm (640px), 3 from lg (1024px) — the closest standard Tailwind fit to the 600/900 design.

const MIN_QTY = 1;
const MAX_QTY = 10;

const breads = [
  {
    name: 'Pan de Masa Madre',
    description: 'Classic sourdough with a chewy crumb and golden crust. Fermented 24h.',
  },
  {
    name: 'Hogaza de Centeno',
    description: 'Dense rye loaf with earthy flavour and thick crust. Slow cold proof.',
  },
  {
    name: 'Barra de Espelta',
    description: 'Light spelt baguette, crisp exterior with mild nutty notes inside.',
  },
  {
    name: 'Pan de Nueces',
    description: 'Walnut loaf with deep caramel tones and a crunchy crust. Honey glazed.',
  },
  {
    name: 'Focaccia de Romero',
    description: 'Olive oil focaccia with rosemary and flaked sea salt. Pillowy texture.',
  },
];

type Bread = (typeof breads)[number];

function PhotoPlaceholder() {
  return (
    <svg viewBox="0 0 160 90" className="block w-full aspect-video" role="img" aria-label="Placeholder: bread photo">
      <rect width="160" height="90" className="fill-accent" />
      <text x="80" y="48" textAnchor="middle" fontSize="8" className="fill-app-text font-body">
        Placeholder: bread photo
      </text>
    </svg>
  );
}

function QuantityPicker({ name }: { name: string }) {
  const [qty, setQty] = useState(MIN_QTY);

  return (
    <div className="flex items-center justify-center gap-token-sm" role="group" aria-label={`Quantity of ${name}`}>
      <button
        type="button"
        className="w-9 h-9 flex items-center justify-center font-body text-lg font-bold text-app-text bg-accent rounded-token focus:outline-2 focus:outline-offset-2 focus:outline-primary disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label={`Decrease quantity of ${name}`}
        disabled={qty <= MIN_QTY}
        onClick={() => setQty((q) => Math.max(MIN_QTY, q - 1))}
      >
        −
      </button>
      <span className="w-9 text-center font-body text-base font-bold text-app-text" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        className="w-9 h-9 flex items-center justify-center font-body text-lg font-bold text-app-text bg-accent rounded-token focus:outline-2 focus:outline-offset-2 focus:outline-primary disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label={`Increase quantity of ${name}`}
        disabled={qty >= MAX_QTY}
        onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
      >
        +
      </button>
    </div>
  );
}

function BreadCard({ bread }: { bread: Bread }) {
  return (
    <article className="bg-bg rounded-token shadow-token overflow-hidden flex flex-col w-full">
      <PhotoPlaceholder />
      <div className="flex flex-col flex-1 gap-token-sm p-token-md">
        <h3 className="font-heading text-xl font-bold text-app-text">{bread.name}</h3>
        <p className="font-body text-base text-app-text line-clamp-2 overflow-hidden">{bread.description}</p>
        <div className="mt-auto flex flex-col gap-token-sm p-token-sm border-2 border-dashed border-primary rounded-token">
          <QuantityPicker name={bread.name} />
          <a
            href="#contact"
            className="block w-full text-center font-body font-bold bg-primary text-bg rounded-token px-token-md py-token-sm hover:opacity-90 transition-opacity focus:outline-2 focus:outline-offset-2 focus:outline-primary"
          >
            Reserve this
          </a>
        </div>
      </div>
    </article>
  );
}

export default function OurBreadsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-accent/20 px-token-md py-token-lg flex flex-col items-center gap-token-sm text-center">
        <h1 className="font-heading text-app-text text-3xl font-bold max-w-3xl">
          Handmade bread, baked fresh every morning in the heart of Madrid
        </h1>
        <Body>Handcrafted slowly, baked with love — reserve your loaf for the week</Body>
      </section>

      <div className="w-full max-w-screen-lg mx-auto px-6 py-token-lg">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {breads.map((bread) => (
            <li key={bread.name} className="flex">
              <BreadCard bread={bread} />
            </li>
          ))}
          <li className="flex items-center justify-center min-h-48 border-2 border-dashed border-accent rounded-token p-token-md text-center">
            <span className="font-body text-sm text-app-text opacity-80">Placeholder: Coming soon</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
