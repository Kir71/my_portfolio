import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { profile } from '@/data/portfolio';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#0f1716]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <p className="font-display text-[#2dd4bf] text-sm font-medium tracking-widest uppercase mb-4">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-balance mb-6">
              Let's build something great together.
            </h2>
            <p className="text-[#8ba3a0] leading-relaxed mb-8 max-w-md">
              Have a project in mind or just want to say hello? I am always open to discussing new
              ideas and opportunities.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 p-4 rounded-xl border border-[#1e2b29] bg-[#131c1b] hover:border-[#2dd4bf]/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#2dd4bf]/10 flex items-center justify-center">
                  <Mail size={18} className="text-[#2dd4bf]" />
                </div>
                <div>
                  <p className="text-xs text-[#8ba3a0]">Email</p>
                  <p className="text-sm text-[#e6f0ee] font-medium group-hover:text-[#2dd4bf] transition-colors">
                    {profile.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-[#1e2b29] bg-[#131c1b]">
                <div className="w-10 h-10 rounded-lg bg-[#2dd4bf]/10 flex items-center justify-center">
                  <MapPin size={18} className="text-[#2dd4bf]" />
                </div>
                <div>
                  <p className="text-xs text-[#8ba3a0]">Location</p>
                  <p className="text-sm text-[#e6f0ee] font-medium">{profile.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl border border-[#1e2b29] bg-[#131c1b]"
            >
              <div className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-[#8ba3a0] mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0f0e] border border-[#1e2b29] text-[#e6f0ee] text-sm placeholder-[#8ba3a0]/50 focus:outline-none focus:border-[#2dd4bf]/50 focus:ring-1 focus:ring-[#2dd4bf]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-[#8ba3a0] mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0f0e] border border-[#1e2b29] text-[#e6f0ee] text-sm placeholder-[#8ba3a0]/50 focus:outline-none focus:border-[#2dd4bf]/50 focus:ring-1 focus:ring-[#2dd4bf]/50 transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-[#8ba3a0] mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0f0e] border border-[#1e2b29] text-[#e6f0ee] text-sm placeholder-[#8ba3a0]/50 focus:outline-none focus:border-[#2dd4bf]/50 focus:ring-1 focus:ring-[#2dd4bf]/50 transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2dd4bf] text-[#0a0f0e] font-medium text-sm hover:bg-[#5eead4] transition-colors glow"
                  >
                    Open email draft
                    <Send size={16} />
                  </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
