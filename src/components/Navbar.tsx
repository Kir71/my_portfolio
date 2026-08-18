import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { profile } from '@/data/portfolio';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(links.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-[#1e2b29]' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="font-display font-bold text-lg tracking-tight">
          <span className="text-[#2dd4bf]">MSH</span>
          <span className="text-[#e6f0ee]">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  active === link.id
                    ? 'text-[#2dd4bf]'
                    : 'text-[#8ba3a0] hover:text-[#e6f0ee]'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-[#2dd4bf]/10" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-5 py-2 text-sm font-medium rounded-full bg-[#2dd4bf] text-[#0a0f0e] hover:bg-[#5eead4] transition-colors"
        >
          Let's talk
        </a>

        <button
          className="md:hidden text-[#e6f0ee] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-[#1e2b29]">
          <ul className="px-6 py-4 space-y-1">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active === link.id
                      ? 'text-[#2dd4bf] bg-[#2dd4bf]/10'
                      : 'text-[#8ba3a0] hover:text-[#e6f0ee] hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 mt-2 rounded-xl text-sm font-medium bg-[#2dd4bf] text-[#0a0f0e] text-center"
              >
                Let's talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
