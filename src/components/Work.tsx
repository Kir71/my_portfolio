import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { projects } from '@/data/portfolio';

export function Work() {
  return (
    <section id="work" className="py-24 sm:py-32 bg-[#0f1716]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4">
              Selected work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
              Projects that i experience work with.
            </h2>
          </div>
          <p className="text-sm text-[#8ba3a0] max-w-xs">
            A selection of recent products spanning mobile app, commerce, and brand.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={i * 60}
              className={project.featured ? 'md:col-span-2' : ''}
            >
              <a
                href={project.link}
                className={`group relative block rounded-2xl overflow-hidden border border-[#1e2b29] bg-[#131c1b] hover:border-[#2dd4bf]/30 transition-colors ${
                  project.featured ? 'md:flex' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${project.featured ? 'md:w-1/2' : ''}`}>
                  <div className={`overflow-hidden ${project.featured ? 'aspect-[16/10] md:aspect-auto md:h-full' : 'aspect-[16/10]'}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131c1b] via-transparent to-transparent" />
                </div>

                <div className={`p-6 sm:p-8 ${project.featured ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-[#2dd4bf] uppercase tracking-wider">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-xs text-[#8ba3a0]">• Featured</span>
                    )}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#e6f0ee] mb-3 group-hover:text-[#2dd4bf] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#8ba3a0] leading-relaxed mb-5">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#1e2b29] text-[#8ba3a0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2dd4bf]">
                    View project
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
