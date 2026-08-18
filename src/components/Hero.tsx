import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#2dd4bf]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#14b8a6]/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {profile.available && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1e2b29] bg-[#0f1716] mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#2dd4bf] opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2dd4bf]" />
              </span>
              <span className="text-xs font-medium text-[#8ba3a0]">Available for new projects</span>
            </div>
          )}

          <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4 animate-fade-up">
            {profile.title}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight text-balance animate-fade-up" style={{ animationDelay: '100ms' }}>
            I design and build <span className="gradient-text">digital products</span> that feel effortless.
          </h1>

          <p className="mt-6 text-lg text-[#8ba3a0] leading-relaxed max-w-xl text-balance animate-fade-up" style={{ animationDelay: '200ms' }}>
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2dd4bf] text-[#0a0f0e] font-medium text-sm hover:bg-[#5eead4] transition-colors glow"
            >
              View my work
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#1e2b29] text-[#e6f0ee] font-medium text-sm hover:border-[#2dd4bf]/40 hover:bg-white/5 transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-up" style={{ animationDelay: '400ms' }}>
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-[#e6f0ee]">{stat.value}</p>
                <p className="text-xs text-[#8ba3a0] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#8ba3a0] hover:text-[#2dd4bf] transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
