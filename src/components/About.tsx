import { MapPin, Mail } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { profile } from '@/data/portfolio';
import profileImage from '@/img/myself.jpg';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <Reveal className="md:col-span-2">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#1e2b29] glow">
                <img
                  src={profileImage}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-5 py-4 border border-[#1e2b29]">
                <p className="font-display text-sm font-semibold text-[#e6f0ee]">{profile.name}</p>
                <p className="text-xs text-[#8ba3a0] mt-0.5">{profile.title}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={100}>
            <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4">
              About me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance mb-6">
              Turning complex problems into clean, human-centered products.
            </h2>
            <p className="text-[#8ba3a0] leading-relaxed mb-8">{profile.bio}</p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-sm text-[#8ba3a0]">
                <MapPin size={16} className="text-[#2dd4bf]" />
                {profile.location}
              </div>
              <div className="flex items-center gap-3 text-sm text-[#8ba3a0]">
                <Mail size={16} className="text-[#2dd4bf]" />
                {profile.email}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {profile.social.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-[#1e2b29] text-sm text-[#8ba3a0] hover:text-[#e6f0ee] hover:border-[#2dd4bf]/40 transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
