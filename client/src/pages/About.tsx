import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Shield, Heart, Star, Award, Zap, Building2, Leaf, Pill, Mail } from "lucide-react";

const executiveTeam = [
  { name: "Brian Redd", title: "Police Chief", email: "brian.redd@slc.gov" },
  { name: "Alex Garcia", title: "Deputy Chief — Administration", email: "alex.garcia@slc.gov" },
  { name: "Bill Manzanares", title: "Deputy Chief — Investigative", email: "bill.manzanares@slc.gov" },
  { name: "Brandon Christiansen", title: "Deputy Chief — Field Operations", email: "brandon.christiansen@slc.gov" },
];

const coreValues = [
  { letter: "S", word: "Service", icon: Shield, desc: "Dedicated to serving the community with integrity and professionalism.", detail: "We exist to serve the people of Salt Lake City. Every interaction is an opportunity to build trust, solve problems, and make our community stronger. Service is not just what we do — it is who we are." },
  { letter: "E", word: "Empathy", icon: Heart, desc: "Understanding and sharing the feelings of those we serve.", detail: "We listen first and act with compassion. By seeking to understand every person's experience and perspective, we build bridges of trust and deliver policing that reflects the needs of our diverse community." },
  { letter: "R", word: "Respect", icon: Star, desc: "Treating every person with dignity and fairness.", detail: "Every person we encounter deserves to be treated with dignity, regardless of circumstance. Respect is the foundation of every interaction — from a routine traffic stop to a crisis intervention." },
  { letter: "V", word: "Valor", icon: Award, desc: "Demonstrating courage in the face of adversity.", detail: "We stand ready to protect our community, even in the most challenging situations. Valor means having the physical and moral courage to do what is right, even when it is difficult." },
  { letter: "E", word: "Excellence", icon: Zap, desc: "Striving for the highest standards in all we do.", detail: "We hold ourselves to the highest standards of performance, training, and accountability. Excellence is a continuous pursuit — we are always learning, improving, and pushing ourselves to be better." },
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Our Department
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-about-title">
            About SLCPD
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Working together to build a community where everyone is <span className="font-bold text-white">safe</span>, <span className="font-bold text-white">supported</span>, and <span className="font-bold text-white">accountable</span>.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-20">

        <section>
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-slc-gold mb-2">Our Vision</p>
            <blockquote className="text-2xl md:text-3xl font-serif text-slc-navy italic max-w-3xl mx-auto leading-relaxed" data-testid="text-vision">
              "Working together to build a community where everyone is safe, supported, and accountable."
            </blockquote>
          </div>
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-slc-gold mb-2">Our Mission</p>
            <blockquote className="text-2xl md:text-3xl font-serif text-slc-navy italic max-w-3xl mx-auto leading-relaxed" data-testid="text-mission">
              "Protecting Utah's Capital City by serving with strength and purpose."
            </blockquote>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy text-center mb-2">Core Values</h2>
          <p className="text-center text-slate-500 mb-10">The values that guide every member of our department</p>
          <div className="grid sm:grid-cols-5 gap-4">
            {coreValues.map((v, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden group cursor-pointer min-h-[220px] bg-slc-navy shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300" data-testid={`card-value-${i}`}>
                <span className="absolute -bottom-4 -right-2 text-[120px] font-black leading-none text-slc-gold/10 select-none pointer-events-none">{v.letter}</span>
                <div className="relative z-10 p-6 h-full flex flex-col">
                  <div className="w-10 h-10 rounded-lg bg-slc-gold/20 flex items-center justify-center mb-3">
                    <v.icon className="w-5 h-5 text-slc-gold" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-1">{v.word}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{v.desc}</p>
                </div>
                <div className="absolute inset-0 bg-slc-blue p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-3xl font-black text-slc-gold">{v.letter}</span>
                    <span className="text-lg font-bold text-white">{v.word}</span>
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed">{v.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy text-center mb-2">Built on What Matters</h2>
          <p className="text-center text-slate-500 mb-10">Three pillars that define our strategic direction</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Our People", desc: "Our people are our greatest strength. We prioritize their wellness, professional development, safety, and shared values to create a thriving and resilient organization.", color: "bg-blue-50 border-blue-200" },
              { title: "Our Community", desc: "We strengthen our community by working together to foster ownership, enhance public safety, create a sense of belonging, and support those who need us most.", color: "bg-green-50 border-green-200" },
              { title: "Our Future", desc: "We shape our future by driving ongoing organizational improvement, embracing technology and innovation, and developing strong leaders for a safer Salt Lake City.", color: "bg-amber-50 border-amber-200" },
            ].map((p, i) => (
              <div key={i} className={`rounded-xl p-8 border ${p.color}`} data-testid={`card-pillar-${i}`}>
                <h3 className="text-xl font-bold text-slc-navy mb-3">{p.title}</h3>
                <p className="text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy text-center mb-2">Community-Supported Policing</h2>
          <div className="max-w-4xl mx-auto space-y-4 text-slate-600 leading-relaxed">
            <p>Crime and public safety are community issues. Therefore, the community and the police must work together with solidarity of purpose to solve them with unilateral responsibility and participation.</p>
            <p>Citizens, the Police Department, other agencies and City government are equally responsible to help reshape this mission and advance in demonstrable steps. Each entity must be willing to work together, to become involved, to take initiative and to cooperate with each other to help make the City more enjoyable and safer for all.</p>
            <p>Community-Supported Policing is the heart of this direction and plan and is a durable platform for sustained action. Each member of the Salt Lake City Police Department is responsible for achieving its mission, owning the outcome and providing consideration for unique circumstances.</p>
            <blockquote className="border-l-4 border-slc-gold pl-6 py-3 bg-amber-50/50 rounded-r-lg italic text-slc-navy font-medium">
              "How members of the department define their role will set the tone for the community."
            </blockquote>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-200">
          <h2 className="text-2xl font-serif font-bold text-slc-navy text-center mb-2">Corporate Social Responsibility</h2>
          <p className="text-center text-slate-500 mb-8">Committed to giving back to the community in unique and innovative ways</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-100" data-testid="card-csr-leed">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center"><Leaf className="w-5 h-5 text-green-700" /></div>
                <h3 className="font-bold text-slc-navy">LEED Platinum Public Safety Building</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">The Public Safety Building is a Net Zero Energy Emissions building, producing as much emissions-free renewable energy as it consumes. Completed in 2013 with voter-approved funding, the facility was awarded LEED Platinum status by the U.S. Green Building Council. It features photovoltaic and solar thermal arrays, high-efficiency systems, and frames views of the Wasatch Mountains.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-100" data-testid="card-csr-drug">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center"><Pill className="w-5 h-5 text-blue-700" /></div>
                <h3 className="font-bold text-slc-navy">Drug Take-Back Receptacle</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">Community members may safely dispose of unused, unneeded, and expired over-the-counter and prescription medications Monday through Friday (closed Holidays), 8 a.m. to 5 p.m. in the receptacle in the lobby of the Public Safety Building, 475 South 300 East.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy text-center mb-2">Meet Our Executive Team</h2>
          <p className="text-center text-slate-500 mb-10">The leadership guiding the Salt Lake City Police Department</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {executiveTeam.map((m, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-6 text-center border border-slate-100 hover:shadow-md transition-shadow" data-testid={`card-exec-${i}`}>
                <div className="w-20 h-20 rounded-full bg-slc-navy flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{m.name.split(" ").map(n => n[0]).join("")}</span>
                </div>
                <h3 className="font-bold text-slc-navy">{m.name}</h3>
                <p className="text-sm text-slate-500 mb-3">{m.title}</p>
                <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1 text-xs text-slc-blue hover:underline">
                  <Mail className="w-3 h-3" /> {m.email}
                </a>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <p className="text-sm text-slate-500">The Police Department is organized into three bureaus. For more information about department structure, contact us.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy text-center mb-2">Our History</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-lg text-slc-navy font-medium mb-4">The Salt Lake City Police Department was established in 1851.</p>
            <div className="text-slate-600 leading-relaxed space-y-4">
              <p>The Salt Lake City Police Department is one of the oldest law enforcement agencies in the western United States. In 1851, under the newly created City Charter, the Mayor authorized a police department to be created. Forty men were appointed and earned 25 cents an hour.</p>
              <p>Over a century later, many things have changed in the Salt Lake City Police Department, but the commitment to public safety and community service remains the cornerstone of our mission.</p>
            </div>
          </div>
        </section>

        <section className="text-center">
          <div className="bg-slc-navy rounded-2xl p-8 md:p-12">
            <Building2 className="w-10 h-10 text-slc-gold mx-auto mb-4" />
            <blockquote className="text-xl md:text-2xl font-serif italic text-white/90 max-w-2xl mx-auto leading-relaxed">
              "I (name) do solemnly swear (or affirm) that I will support, obey, and defend the Constitution of the United States and the Constitution of the State of Utah, and that I will discharge the duties of my office with fidelity."
            </blockquote>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
