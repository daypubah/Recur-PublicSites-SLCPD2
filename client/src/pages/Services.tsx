import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FileText, Bike, ClipboardList, HeartHandshake, HelpCircle, ExternalLink, AlertTriangle, Shield, Car, Siren, FileSearch, ArrowRight } from "lucide-react";

const quickActions = [
  { title: "File a Police Report", desc: "Submit a report online for free. Get an official case number upon approval.", href: "https://slcpd.mycasenumber.us/", icon: FileText },
  { title: "Traffic Crash Report", desc: "File a hit-and-run or traffic crash report online (no injuries).", href: "https://secure.coplogic.com/dors/startreport/106911800/134020016/en", icon: Car },
  { title: "GRAMA Records Request", desc: "Request a copy of police records. $15 per report up to 50 pages.", href: "https://saltlakecityut.justfoia.com/publicportal/home/newrequest", icon: FileSearch },
  { title: "Bike Registration", desc: "Register your bike for free so we can identify and return it if stolen.", href: "https://secure.coplogic.com/dors/startreport/106911800/300000878/en", icon: Bike },
  { title: "Special Needs Registry", desc: "Register someone who may wander due to autism or another disability.", href: "https://www.myslc.gov/s/lwcos?c__target=c:cRM_LWCRequestFormEnglish&c__layout=lightning&c__ContextId=a0F5G00000JZ0x6UAD", icon: HeartHandshake },
  { title: "SLC Alert Notifications", desc: "Sign up for emergency notifications from Salt Lake City.", href: "https://www.slc.gov/em/be-ready/slc-alert/", icon: Siren },
];

const onlineReportTypes = [
  "Burglary (no force used)", "Criminal Mischief / Vandalism", "Graffiti (except religious institutions)",
  "Harassment (non-domestic violence)", "Larceny / Thefts from buildings and yards", "Shoplifting (suspect not on scene)",
  "Car Strips (including catalytic converter)", "Bike Thefts and Strips", "Fraud (wire, false pretenses, identity theft, credit cards)",
  "Hit and Run (no injuries)", "Lost Property", "Car Prowls / Vehicle Burglary", "Supplemental Reporting to existing case",
];

const notAccepted = [
  "Value over $25,000 (or fraud over $100,000)", "Firearms (lost, missing, or stolen)",
  "Stolen Vehicles or License Plates", "Damage by fire or explosives",
  "Graffiti at religious institutions", "Domestic Violence", "Assaults or threats",
];

const faqSections = [
  { q: "Where is the Public Safety Building?", a: "475 South 300 East, Salt Lake City, UT 84111. Lobby hours: Monday–Friday, 8 a.m. – 5 p.m.; closed Holidays. Mailing address: PO Box 145497, SLC, UT 84114-5497." },
  { q: "How do I get fingerprinted?", a: "Livescan fingerprints are available Monday–Friday, 12 p.m. – 4 p.m. at the PSB (must arrive by 3:30 p.m.). Fee is $15 per card. You must live or work in SLC jurisdiction. Bring current photo ID." },
  { q: "How do I request a clearance letter?", a: "Download the clearance letter form from our website. Cost is $10. Bring a photo copy of current, valid US identification. For statewide checks, visit Bureau of Criminal Investigation (BCI) at 3888 W. 5400 S., Kearns." },
  { q: "How do I pick up evidence/property?", a: "Appointments required. Call (801) 799-3041 Monday–Friday, 8 a.m. – 4 p.m. Property release: Monday, Wednesday, Friday, 10 a.m. – 2 p.m. at 4710 W 1525 S, Unit G. Bring case number and photo ID." },
  { q: "How do I get a record expunged?", a: "Begin with Bureau of Criminal Investigation (BCI) at bci.utah.gov. Follow their procedure through the courts. Then bring original Certificate of Expungement and court document signed by a judge to SLCPD." },
  { q: "How do I request a police report (GRAMA)?", a: "$15 processing fee per report (up to 50 pages, $.25/page after). Submit online via the GRAMA portal or in person at the PSB. GRAMA law allows 10 business days for response." },
  { q: "Where can I dispose of unused medications?", a: "Drug take-back receptacle is available in the PSB lobby, Monday–Friday, 8 a.m. – 5 p.m. Accepts over-the-counter and prescription medications." },
  { q: "How do I get a No Trespassing sign?", a: "Fill out a No Trespassing Affidavit (notarized), then bring the completed form to the PSB lobby or contact your Community Liaison Officer." },
  { q: "What is the alarm ordinance?", a: "A private security guard should respond to your burglar alarm first and determine if police are needed. False alarm penalties range from $100–$450 depending on frequency. Robbery/panic/duress alarms still receive police priority response." },
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Public Services & Resources
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-services-title">
            Services & Resources
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Access <span className="font-bold text-white">online reporting</span>, records requests, bike registration, and other police department services.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-20">

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2 text-center">Quick Actions</h2>
          <p className="text-slate-500 text-center mb-8 text-sm">File reports, request records, and access key services</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((a, i) => (
              <a key={i} href={a.href} target="_blank" rel="noopener noreferrer" className="rounded-xl p-6 border border-slate-200 bg-white hover:border-slc-blue hover:shadow-lg transition-all group" data-testid={`link-action-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-slc-navy/5 flex items-center justify-center shrink-0 group-hover:bg-slc-blue/10 transition-colors">
                    <a.icon className="w-5 h-5 text-slc-navy group-hover:text-slc-blue transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slc-navy flex items-center gap-1.5 group-hover:text-slc-blue transition-colors">{a.title} <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-slc-blue" /></h3>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{a.desc}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 md:p-10 border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-slc-navy flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Online Police Reporting</h2>
          </div>
          <p className="text-slate-500 mb-8 ml-[52px]">Not all incidents may be reported online. Call <strong className="text-slc-navy">911</strong> if there is immediate danger, a crime is in progress, or the suspect is on scene.</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-slc-navy mb-4 flex items-center gap-2 text-sm uppercase tracking-wide"><ClipboardList className="w-4 h-4 text-slc-blue" /> You Can File Online</h3>
              <ul className="space-y-2">
                {onlineReportTypes.map((t, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slc-blue mt-1.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-red-700 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide"><AlertTriangle className="w-4 h-4 text-red-500" /> Not Accepted Online</h3>
              <ul className="space-y-2">
                {notAccepted.map((t, i) => (
                  <li key={i} className="text-sm text-red-600/80 flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-white rounded-xl border border-slate-200">
                <p className="text-sm text-slate-600">If your report is not eligible for online filing, call dispatch at <strong className="text-slc-navy">(801) 799-3000</strong>.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-bold text-slc-navy mb-4 text-sm uppercase tracking-wide">Process After Filing</h3>
            <div className="grid sm:grid-cols-4 gap-4">
              {["Reviewed by SLCPD", "Temporary case number issued", "Detective may contact you", "Official case number on approval"].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="w-9 h-9 rounded-full bg-slc-navy text-white text-sm font-bold flex items-center justify-center mx-auto mb-2">{i + 1}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-slc-gold/20 flex items-center justify-center">
              <FileSearch className="w-5 h-5 text-slc-gold" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy">GRAMA Records Request</h2>
          </div>
          <p className="text-slate-500 mb-6 ml-[52px]">The Government Records Access and Management Act (GRAMA) gives the public the right to access government records.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-slc-navy mb-3">Submit Online</h3>
              <p className="text-sm text-slate-500 mb-4 leading-relaxed">Use the online GRAMA portal to submit your request electronically.</p>
              <a href="https://saltlakecityut.justfoia.com/publicportal/home/newrequest" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-navy text-white rounded-lg text-sm font-bold hover:bg-slc-blue transition-colors" data-testid="link-grama-online">
                Submit GRAMA Request <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-slc-navy mb-3">Submit In Person</h3>
              <p className="text-sm text-slate-500 mb-2 leading-relaxed">Bring completed form, photo ID, and payment to:</p>
              <p className="text-sm text-slc-navy font-bold">Public Safety Building — Service Desk</p>
              <p className="text-sm text-slate-600">475 South 300 East, SLC, UT 84111</p>
              <p className="text-sm text-slate-600">Monday–Friday, 12 p.m. – 4 p.m.</p>
            </div>
          </div>
          <div className="mt-4 bg-slc-gold/10 rounded-xl p-5 border border-slc-gold/30">
            <p className="text-sm text-slate-700"><strong className="text-slc-navy">Fees:</strong> $15 per report (up to 50 pages), $.25/page after. Body cam video: $33. Redaction: $46/hr. Staff time: $20/hr (first 15 min free). Response time: 10 business days.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2 text-center flex items-center justify-center gap-2">
            <HelpCircle className="w-6 h-6 text-slc-blue" /> Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-center mb-8 text-sm">Common questions about SLCPD services</p>
          <div className="space-y-3 max-w-4xl mx-auto">
            {faqSections.map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors group" data-testid={`faq-${i}`}>
                <summary className="px-6 py-4 cursor-pointer font-semibold text-slc-navy hover:text-slc-blue transition-colors list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform text-lg">&#9662;</span>
                </summary>
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

      </div>
      <Footer />
    </div>
  );
}
