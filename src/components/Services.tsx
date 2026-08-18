import { PenTool, LayoutGrid, Code2, Sparkles, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { services } from '@/data/portfolio';

const icons: Record<string, LucideIcon> = {
  PenTool,
  LayoutGrid,
  Code2,
  Sparkles,
};

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#0f1716]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-16">
          <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4">
            What I do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
            Services that take a product from idea to launch.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Sparkles;
            return (
              <Reveal key={service.title} delay={i * 80}>
                <div className="group h-full p-6 rounded-2xl border border-[#1e2b29] bg-[#131c1b] hover:border-[#2dd4bf]/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center mb-5 group-hover:bg-[#2dd4bf]/20 transition-colors">
                    <Icon size={22} className="text-[#2dd4bf]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#e6f0ee] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#8ba3a0] leading-relaxed">{service.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
