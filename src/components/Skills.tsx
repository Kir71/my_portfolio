import { Reveal } from '@/components/Reveal';
import { skills } from '@/data/portfolio';

const categories = ['Design', 'Engineering', 'Tools'];

export function Skills() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-16">
          <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4">
            Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
            A toolkit built across design and engineering.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {categories.map((cat) => (
            <Reveal key={cat}>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#2dd4bf] uppercase tracking-wider mb-6">
                  {cat}
                </h3>
                <div className="space-y-5">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-[#e6f0ee] font-medium">{skill.name}</span>
                          <span className="text-[#8ba3a0]">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#1e2b29] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#14b8a6] to-[#2dd4bf]"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
