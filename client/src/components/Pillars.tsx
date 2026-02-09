import { Shield, Users, Lightbulb, Heart } from "lucide-react";

const pillars = [
  {
    title: "Our People",
    icon: Users,
    description: "Our people are our greatest strength, and we prioritize their wellness, professional development, safety, and shared values to create a thriving and resilient organization.",
  },
  {
    title: "Our Community",
    icon: Heart,
    description: "We strengthen our community by working together to foster ownership, enhance public safety, create a sense of belonging, and support those who need us most.",
  },
  {
    title: "Our Future",
    icon: Lightbulb,
    description: "We shape our future by driving ongoing organizational improvement, embracing technology and innovation, and developing strong leaders for a safer Salt Lake City.",
  },
];

const coreValues = [
  { letter: "S", word: "Service", detail: "Dedicated to serving the community with integrity and professionalism.", gradient: "linear-gradient(135deg, #2563eb, #1e3a8a)" },
  { letter: "E", word: "Empathy", detail: "Understanding and sharing the feelings of those we serve.", gradient: "linear-gradient(135deg, #e11d48, #9f1239)" },
  { letter: "R", word: "Respect", detail: "Treating every person with dignity and fairness.", gradient: "linear-gradient(135deg, #d97706, #92400e)" },
  { letter: "V", word: "Valor", detail: "Demonstrating courage in the face of adversity.", gradient: "linear-gradient(135deg, #059669, #065f46)" },
  { letter: "E", word: "Excellence", detail: "Striving for the highest standards in all we do.", gradient: "linear-gradient(135deg, #7c3aed, #5b21b6)" },
];

export function Pillars() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-slc-navy relative">
        <div className="absolute inset-0 bg-[url('/assets/slc-skyline.png')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slc-gold/20 border border-slc-gold/40 text-slc-gold text-xs font-bold tracking-widest uppercase mb-4">
              <Shield className="w-3.5 h-3.5" /> Built on What Matters
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Serving with Integrity
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Protecting Utah's Capital City by serving with strength and purpose.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm hover:bg-white/10 transition-all">
                <div className="w-12 h-12 rounded-lg bg-slc-gold/20 flex items-center justify-center mb-5">
                  <pillar.icon className="w-6 h-6 text-slc-gold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-serif">{pillar.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-12">
            <h3 className="text-center text-sm font-bold tracking-widest uppercase text-slc-gold mb-8">Our Core Values</h3>
            <div className="grid grid-cols-5 gap-3 max-w-4xl mx-auto">
              {coreValues.map((v, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden group cursor-pointer min-h-[160px] shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300" style={{ background: v.gradient }} data-testid={`card-value-home-${i}`}>
                  <span className="absolute -bottom-3 -right-1 text-[90px] font-black leading-none text-white/10 select-none pointer-events-none">{v.letter}</span>
                  <div className="relative z-10 p-5 h-full flex flex-col justify-end">
                    <h4 className="text-lg font-black text-white">{v.word}</h4>
                  </div>
                  <div className="absolute inset-0 bg-slc-navy/95 p-5 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <span className="text-2xl font-black text-slc-gold mb-1">{v.letter}</span>
                    <span className="text-sm font-bold text-white mb-2">{v.word}</span>
                    <p className="text-white/70 text-xs leading-relaxed">{v.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
