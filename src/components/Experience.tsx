import { Briefcase } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { experience } from '@/data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-16">
          <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4">
            Career
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
            Experience that shaped how I work.
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-[#1e2b29] sm:-translate-x-px" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <Reveal key={exp.role + exp.company} delay={i * 80}>
                <div
                  className={`relative flex flex-col sm:flex-row sm:items-start gap-6 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  <div className="sm:w-1/2 sm:px-8">
                    <div
                      className={`p-6 rounded-2xl border border-[#1e2b29] bg-[#131c1b] hover:border-[#2dd4bf]/30 transition-colors ${
                        i % 2 === 0 ? 'sm:text-right' : ''
                      }`}
                    >
                      <span className="text-xs font-medium text-[#2dd4bf] uppercase tracking-wider">
                        {exp.period}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#e6f0ee] mt-2 mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-[#2dd4bf] mb-3">
                        {exp.company} • {exp.location}
                      </p>
                      <p className="text-sm text-[#8ba3a0] leading-relaxed mb-4">{exp.description}</p>
                      <ul className={`space-y-2 ${i % 2 === 0 ? 'sm:list-none' : ''}`}>
                        {exp.achievements.map((a) => (
                          <li
                            key={a}
                            className={`text-sm text-[#8ba3a0] flex gap-2 ${
                              i % 2 === 0 ? 'sm:flex-row-reverse sm:text-right' : ''
                            }`}
                          >
                            <span className="text-[#2dd4bf] mt-1 shrink-0">▹</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 sm:-translate-x-1/2">
                    <div className="w-8 h-8 rounded-full bg-[#0a0f0e] border-2 border-[#2dd4bf] flex items-center justify-center">
                      <Briefcase size={14} className="text-[#2dd4bf]" />
                    </div>
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
