import { useEffect, useState } from 'react';
import { NavLink } from './core/ui';
import HomePage from './pages/HomePage';
import OurBreadsPage from './pages/OurBreadsPage';
import ContactPage from './pages/ContactPage';

// Router shell: simple hash routing (react-router-dom is not installed). The navbar and footer are shared by
// every page, so they live here once instead of being copied into each page.

type Route = 'home' | 'breads' | 'contact';

const LINKS: { route: Route; href: string; label: string }[] = [
  { route: 'home', href: '#home', label: 'Home' },
  { route: 'breads', href: '#breads', label: 'Our Breads' },
  { route: 'contact', href: '#contact', label: 'Contact' },
];

function routeFromHash(hash: string): Route {
  if (hash === '#contact') return 'contact';
  if (hash === '#breads') return 'breads';
  return 'home';
}

function NavItems({ current }: { current: Route }) {
  return (
    <>
      {LINKS.map((link) => (
        <li key={link.route}>
          {link.route === current ? (
            <span className="underline decoration-primary decoration-2 underline-offset-4 font-bold">
              <NavLink href={link.href}>
                {link.label}
                <span className="sr-only"> (current page)</span>
              </NavLink>
            </span>
          ) : (
            <NavLink href={link.href}>{link.label}</NavLink>
          )}
        </li>
      ))}
    </>
  );
}

function Navbar({ current }: { current: Route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [current]);

  return (
    <header className="sticky top-0 z-10 bg-bg/90 backdrop-blur-md shadow-token">
      <nav aria-label="Main" className="flex flex-wrap items-center justify-between px-token-lg py-token-md">
        <a
          href="#home"
          className="font-heading text-xl font-bold text-app-text rounded-token focus:outline-2 focus:outline-offset-2 focus:outline-primary"
        >
          Pan de Luna
        </a>
        <ul className="hidden md:flex items-center gap-token-lg">
          <NavItems current={current} />
        </ul>
        <button
          type="button"
          className="md:hidden flex flex-col gap-1 p-token-sm rounded-token focus:outline-2 focus:outline-offset-2 focus:outline-primary"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block w-6 h-0.5 bg-app-text" />
          <span className="block w-6 h-0.5 bg-app-text" />
          <span className="block w-6 h-0.5 bg-app-text" />
        </button>
        {open && (
          <ul id="mobile-menu" className="md:hidden w-full flex flex-col gap-token-sm pt-token-md">
            <NavItems current={current} />
          </ul>
        )}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-bg font-body text-center px-token-md py-token-md">
      Pan de Luna · Calle Mayor 10, Madrid
    </footer>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(routeFromHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="bg-bg min-h-screen font-body text-app-text flex flex-col">
      <Navbar current={route} />
      <main className="flex-1">
        {route === 'contact' && <ContactPage />}
        {route === 'breads' && <OurBreadsPage />}
        {route === 'home' && <HomePage />}
      </main>
      <Footer />
    </div>
  );
}
