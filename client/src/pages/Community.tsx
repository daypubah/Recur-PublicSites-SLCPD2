import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Coffee, Users, Compass, Eye, Zap, HeartHandshake, Brain, Building, ThumbsUp, ThumbsDown, ExternalLink, Phone, Mail } from "lucide-react";

const programs = [
  { title: "Coffee with a Cop", desc: "An opportunity for the public to meet with officers in a comfortable environment and talk about any subject — from crime trends to neighborhood nuisance issues, public safety management to how to join our team.", icon: Coffee, color: "bg-amber-50 border-amber-200" },
  { title: "Community Liaison Officers", desc: "If you have a problem in your neighborhood — from graffiti to loud parties, drug dealers to gangs — your Community Liaison Officer is ready to connect you with the law enforcement and community resources necessary to address the issue.", icon: Users, color: "bg-blue-50 border-blue-200" },
  { title: "Law Enforcement Explorers", desc: "The Law Enforcement Explorer Program (Post #2471) is open to young men and women ages 14 to 20. Sponsored by the Salt Lake City Police Department, it provides hands-on learning about law enforcement careers.", icon: Compass, color: "bg-green-50 border-green-200" },
  { title: "Neighborhood Watch", desc: "One of the most effective and least expensive ways to prevent crime and reduce fear. It forges bonds among area residents, helps reduce burglaries, robberies and car prowls, and improves relations between law enforcement and the community.", icon: Eye, color: "bg-purple-50 border-purple-200" },
  { title: "SpeedWatch SLC", desc: "SpeedWatchSLC aims to help educate the public about traffic safety. Find useful information related to speed and other traffic issues in your area.", icon: Zap, color: "bg-red-50 border-red-200" },
];

const cccTeams = [
  { name: "Community Connection Team", desc: "Case workers and social workers serving as liaisons between front-line police work and the community. Services include triage, short-term therapeutic intervention, care coordination, housing navigation, and behavioral health system navigation.", icon: HeartHandshake, color: "bg-blue-50" },
  { name: "HOST (Homeless Outreach Service Team)", desc: "A proactive and collaborative effort to move the community into a partnership with the police and homeless service providers to connect homeless individuals with social services and resources.", icon: Building, color: "bg-green-50" },
  { name: "CIT (Crisis Intervention Team)", desc: "Specially trained law enforcement officers with tactics to effectively deal with situations involving people experiencing a mental health crisis. Officers are trained to identify characteristics of various mental disorders and provide safer interventions.", icon: Brain, color: "bg-purple-50" },
];

export default function Community() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Community Engagement
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-community-title">
            Community
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            <span className="font-bold text-white">Community solidarity</span> is coming together to make a better community — together. We can do some, but when we join forces, we do more.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-20">

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2 text-center">Community Engagement Programs</h2>
          <p className="text-center text-slate-500 mb-10">Get involved and make a difference in your neighborhood</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {programs.map((p, i) => (
              <div key={i} className={`rounded-xl p-6 border bg-white border-slate-200 hover:border-slc-blue hover:shadow-lg transition-all group`} data-testid={`card-program-${i}`}>
                <div className="w-10 h-10 rounded-lg bg-slc-navy/5 group-hover:bg-slc-blue/10 transition-colors flex items-center justify-center mb-3">
                  <p.icon className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
            <div className="rounded-xl p-6 border bg-slate-50 border-slate-200 hover:shadow-md transition-shadow flex flex-col justify-center items-center text-center" data-testid="card-program-outreach">
              <Phone className="w-8 h-8 text-slc-blue mb-3" />
              <h3 className="font-bold text-slc-navy mb-1">Community Outreach Unit</h3>
              <p className="text-sm text-slate-600 mb-2">For all community engagement inquiries</p>
              <p className="text-sm font-medium text-slc-navy">(801) 799-3367</p>
              <a href="mailto:SLCPDOutreach@slc.gov" className="text-xs text-slc-blue hover:underline mt-1">SLCPDOutreach@slc.gov</a>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-200">
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2 text-center">Community Connection Center</h2>
          <p className="text-center text-slate-500 mb-2">Three teams, one center</p>
          <p className="text-center text-sm italic text-slc-navy mb-8">"To provide a safe environment for people to access individualized care, support, and appropriate community resources."</p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {cccTeams.map((t, i) => (
              <div key={i} className={`${t.color} rounded-xl p-6 border border-slate-100`} data-testid={`card-ccc-${i}`}>
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center mb-3">
                  <t.icon className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy mb-2">{t.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-100 flex flex-wrap gap-6 items-center justify-center text-sm">
            <div className="flex items-center gap-2"><Building className="w-4 h-4 text-slate-400" /> 475 South 300 East, SLC, UT 84111</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400" /> (801) 799-3533</div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400" /> <a href="mailto:CommunityConnectionTeam@slc.gov" className="text-slc-blue hover:underline">CommunityConnectionTeam@slc.gov</a></div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">We are no longer a walk-in facility. Please call (801) 799-3533 or email to schedule an appointment.</p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2 text-center">Send Us Your Feedback</h2>
          <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto">Please let us know if you believe a department member provided exceptional service, made a mistake, or violated policy. Should you request to be contacted, we will be in touch within 3–5 days.</p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-green-50 rounded-xl p-8 border border-green-200 text-center" data-testid="card-compliment">
              <ThumbsUp className="w-10 h-10 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slc-navy mb-2">File a Compliment</h3>
              <p className="text-sm text-slate-600 mb-4">Share a positive experience you had with a department employee.</p>
              <a href="https://forms.office.com/Pages/ResponsePage.aspx?id=Usmin1DdBku6akub163aAw6Jdux_cINCqlEmMRkGqxFUN0I5VU9IRFBaQ1pUWEQ0QVVTRkVBQzBNVC4u" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors" data-testid="link-compliment">
                File Compliment <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="bg-red-50 rounded-xl p-8 border border-red-200 text-center" data-testid="card-complaint">
              <ThumbsDown className="w-10 h-10 text-red-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slc-navy mb-2">File a Complaint</h3>
              <p className="text-sm text-slate-600 mb-4">If actions did not match your expectations. For urgent matters, call (801) 799-3351.</p>
              <a href="https://forms.office.com/g/yBAnfLzLgv" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors" data-testid="link-complaint">
                File Complaint <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-slc-navy rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-serif font-bold text-white mb-4">Community-Supported Policing</h2>
          <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">Community-Supported Policing is the heart of our direction — a durable platform for sustained action. Each member of the department is responsible for achieving its mission, owning the outcome, and providing consideration for unique circumstances. Likewise, the community has a stake in the outcome and shares responsibility for making this city both safer and more enjoyable.</p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
