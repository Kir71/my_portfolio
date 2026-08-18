import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#1e2b29] py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <a href="#home" className="font-display font-bold text-lg">
              <span className="text-[#2dd4bf]">MSH</span>
              <span className="text-[#e6f0ee]">.</span>
            </a>
            <span className="text-sm text-[#8ba3a0]">© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-5">
            {profile.social.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#8ba3a0] hover:text-[#2dd4bf] transition-colors"
              >
                {s.label}
              </a>
            ))}
            <a
              href="#home"
              className="w-9 h-9 rounded-full border border-[#1e2b29] flex items-center justify-center text-[#8ba3a0] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/40 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
