import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Shield, ThumbsUp, ThumbsDown, ExternalLink, Phone, Scale } from "lucide-react";

export default function InternalAffairs() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Accountability & Oversight
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-ia-title">
            Internal Affairs
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Ensuring <span className="font-bold text-white">accountability</span> and maintaining the highest standards of <span className="font-bold text-white">professional conduct</span> within the department.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-16">

        <section className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">About Internal Affairs</h2>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">The Internal Affairs Unit investigates complaints against department employees and ensures adherence to departmental policies and procedures. All complaints are thoroughly reviewed, and findings are reported to ensure transparency and accountability.</p>
          <p className="text-slate-600 leading-relaxed">Community feedback is important to the Police Department and is appreciated. Should you request to be contacted, we will be in touch within 3–5 days.</p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-8 text-center">Send Us Your Feedback</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-xl p-8 border border-slate-200 hover:shadow-md transition-all text-center" data-testid="card-ia-compliment">
              <ThumbsUp className="w-10 h-10 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slc-navy mb-2">File a Compliment</h3>
              <p className="text-sm text-slate-600 mb-4">If you want to share a positive experience you had with a department employee, complete a compliment form.</p>
              <a href="https://forms.office.com/Pages/ResponsePage.aspx?id=Usmin1DdBku6akub163aAw6Jdux_cINCqlEmMRkGqxFUN0I5VU9IRFBaQ1pUWEQ0QVVTRkVBQzBNVC4u" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors" data-testid="link-ia-compliment">
                File Compliment <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="bg-white rounded-xl p-8 border border-slate-200 hover:shadow-md transition-all text-center" data-testid="card-ia-complaint">
              <ThumbsDown className="w-10 h-10 text-red-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slc-navy mb-2">File a Complaint</h3>
              <p className="text-sm text-slate-600 mb-4">Should you find the actions of a department employee do not match your expectations, you may register a complaint.</p>
              <a href="https://forms.office.com/g/yBAnfLzLgv" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors" data-testid="link-ia-complaint">
                File Complaint <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-sm text-slate-500 flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" /> For urgent matters, call <strong>(801) 799-3351</strong>
            </p>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Scale className="w-6 h-6 text-slc-blue" />
            <h2 className="text-xl font-serif font-bold text-slc-navy">Civilian Review Board</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">The independent Civilian Review Board reviews Internal Affairs investigations and findings. Their reports are published to ensure transparency and accountability in policing. The Board provides civilian oversight of police conduct and helps maintain public trust in the department.</p>
        </section>

      </div>

      <Footer />
    </div>
  );
}
