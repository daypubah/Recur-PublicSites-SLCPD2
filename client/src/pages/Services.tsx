import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FileText, Bike, ClipboardList, HeartHandshake, HelpCircle, ExternalLink, AlertTriangle, Shield, Fingerprint, Car, Volume2, MapPin, Package, Siren, FileSearch } from "lucide-react";

const quickActions = [
  { title: "File a Police Report", desc: "Submit a report online for free. Get an official case number upon approval.", href: "https://slcpd.mycasenumber.us/", icon: FileText, color: "bg-blue-50 border-blue-200 hover:border-slc-blue" },
  { title: "Traffic Crash Report", desc: "File a hit-and-run or traffic crash report online (no injuries).", href: "https://secure.coplogic.com/dors/startreport/106911800/134020016/en", icon: Car, color: "bg-amber-50 border-amber-200 hover:border-slc-gold" },
  { title: "GRAMA Records Request", desc: "Request a copy of police records. $15 per report up to 50 pages.", href: "https://saltlakecityut.justfoia.com/publicportal/home/newrequest", icon: FileSearch, color: "bg-green-50 border-green-200 hover:border-green-500" },
  { title: "Bike Registration", desc: "Register your bike for free so we can identify and return it if stolen.", href: "https://secure.coplogic.com/dors/startreport/106911800/300000878/en", icon: Bike, color: "bg-purple-50 border-purple-200 hover:border-purple-500" },
  { title: "Special Needs Registry", desc: "Register someone who may wander due to autism or another disability.", href: "https://www.myslc.gov/s/lwcos?c__target=c:cRM_LWCRequestFormEnglish&c__layout=lightning&c__ContextId=a0F5G00000JZ0x6UAD", icon: HeartHandshake, color: "bg-red-50 border-red-200 hover:border-red-500" },
  { title: "SLC Alert Notifications", desc: "Sign up for emergency notifications from Salt Lake City.", href: "https://www.slc.gov/em/be-ready/slc-alert/", icon: Siren, color: "bg-orange-50 border-orange-200 hover:border-orange-500" },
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

      <section className="bg-slc-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-black mb-4" data-testid="text-services-title">Services & Resources</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">Access online reporting, records requests, bike registration, and other police department services.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-20">

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-8 text-center">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((a, i) => (
              <a key={i} href={a.href} target="_blank" rel="noopener noreferrer" className={`rounded-xl p-6 border transition-all ${a.color} group`} data-testid={`link-action-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/80 flex items-center justify-center shrink-0">
                    <a.icon className="w-5 h-5 text-slc-navy" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slc-navy flex items-center gap-1">{a.title} <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-slc-blue" /></h3>
                    <p className="text-sm text-slate-600 mt-1">{a.desc}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">Online Police Reporting</h2>
          <p className="text-slate-600 mb-6">Not all incidents may be reported online. Please call 911 if there is immediate danger, a crime is in progress, or the suspect is on scene.</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-slc-navy mb-3 flex items-center gap-2"><ClipboardList className="w-4 h-4 text-slc-blue" /> You Can File Online</h3>
              <ul className="space-y-1.5">
                {onlineReportTypes.map((t, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slc-blue mt-1.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-red-600" /> Not Accepted Online</h3>
              <ul className="space-y-1.5">
                {notAccepted.map((t, i) => (
                  <li key={i} className="text-sm text-red-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500 mt-4">If your report is not eligible for online filing, please call dispatch at <strong>(801) 799-3000</strong>.</p>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-xl p-5 border border-slate-100">
            <h3 className="font-bold text-slc-navy mb-3">Process After Filing</h3>
            <div className="grid sm:grid-cols-4 gap-4">
              {["Reviewed by SLCPD", "Temporary case number issued", "Detective may contact you", "Official case number on approval"].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="w-8 h-8 rounded-full bg-slc-navy text-white text-sm font-bold flex items-center justify-center mx-auto mb-2">{i + 1}</div>
                  <p className="text-xs text-slate-600">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">GRAMA Records Request</h2>
          <p className="text-slate-600 mb-6">The Government Records Access and Management Act (GRAMA) gives the public the right to access government records.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="font-bold text-slc-navy mb-3">Submit Online</h3>
              <p className="text-sm text-slate-600 mb-4">Use the online GRAMA portal to submit your request.</p>
              <a href="https://saltlakecityut.justfoia.com/publicportal/home/newrequest" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-slc-blue text-white rounded-lg text-sm font-medium hover:bg-slc-navy transition-colors" data-testid="link-grama-online">
                Submit GRAMA Request <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="font-bold text-slc-navy mb-3">Submit In Person</h3>
              <p className="text-sm text-slate-600 mb-2">Bring completed form, photo ID, and payment to:</p>
              <p className="text-sm text-slate-700 font-medium">Public Safety Building — Service Desk</p>
              <p className="text-sm text-slate-600">475 South 300 East, SLC, UT 84111</p>
              <p className="text-sm text-slate-600">Monday–Friday, 12 p.m. – 4 p.m.</p>
            </div>
          </div>
          <div className="mt-4 bg-amber-50 rounded-xl p-4 border border-amber-200">
            <p className="text-sm text-amber-800"><strong>Fees:</strong> $15 per report (up to 50 pages), $.25/page after. Body cam video: $33. Redaction: $46/hr. Staff time: $20/hr (first 15 min free). Response time: 10 business days.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-8 text-center flex items-center justify-center gap-2">
            <HelpCircle className="w-6 h-6 text-slc-blue" /> Frequently Asked Questions
          </h2>
          <div className="space-y-3 max-w-4xl mx-auto">
            {faqSections.map((faq, i) => (
              <details key={i} className="bg-slate-50 rounded-xl border border-slate-200 group" data-testid={`faq-${i}`}>
                <summary className="px-6 py-4 cursor-pointer font-medium text-slc-navy hover:text-slc-blue transition-colors list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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
