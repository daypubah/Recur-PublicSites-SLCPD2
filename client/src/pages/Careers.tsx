import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Shield, Users, Briefcase, ExternalLink, Mail, ChevronDown } from "lucide-react";

const civilianJobs = [
  { title: "Community Response Specialist", desc: "Performs various non-emergency, low-hazard duties both in the office and in the field. Interacts with the public under the supervision of a police supervisor." },
  { title: "Crime Scene Technician", desc: "Provides crime scene processing and evidence collection, particularly in fingerprints, photographs, and physical evidence. Requires a bachelor's degree in Forensic Science or related field. Includes shift work and frequent overtime." },
  { title: "Evidence Technician", desc: "Performs specialized clerical work including properly securing, storing, and disposing of seized evidence and property. Requires a High School diploma and ability to maintain confidentiality." },
  { title: "Records Technician", desc: "Processes and maintains police reports and records through computer-aided dispatch. Assists officers and the public in relation to police records. Distributes reports and inter-departmental mail." },
  { title: "Office Technician", desc: "Performs varied secretarial work including typing, word processing, filing, scheduling, preparing reports, and transcribing. Requires two years paid office experience." },
];

export default function Careers() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Career Opportunities
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-careers-title">
            Join Our Team
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We are recruiting the <span className="font-bold text-white">best and brightest</span> individuals to serve the community as part of the Salt Lake City Police Department.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-20">

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-all" data-testid="card-sworn">
            <div className="w-12 h-12 rounded-xl bg-slc-navy flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-slc-gold" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-3">Sworn Careers</h2>
            <p className="text-slate-600 mb-6">Police officers have the ability to work several different specialized assignments during their career. Many career opportunities are available within the department.</p>
            <a href="https://police.slc.gov/careers/joinourteam/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-navy text-white rounded-lg text-sm font-medium hover:bg-slc-blue transition-colors" data-testid="link-sworn-careers">
              Learn About Sworn Careers <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-all" data-testid="card-civilian">
            <div className="w-12 h-12 rounded-xl bg-slc-navy flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-slc-gold" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-3">Civilian Careers</h2>
            <p className="text-slate-600 mb-6">A wide variety of civilian positions, including Information Specialist, Crime Lab Technician, and Office Technician, are available as vacancies occur.</p>
            <a href="https://slcgov.wd1.myworkdayjobs.com/SLC" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-navy text-white rounded-lg text-sm font-medium hover:bg-slc-blue transition-colors" data-testid="link-civilian-careers">
              View Current Openings <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 text-center">Civilian Position Descriptions</h2>
          <div className="space-y-3 max-w-4xl mx-auto">
            {civilianJobs.map((job, i) => (
              <details key={i} className="bg-slate-50 rounded-xl border border-slate-200 group" data-testid={`job-${i}`}>
                <summary className="px-6 py-4 cursor-pointer font-medium text-slc-navy hover:text-slc-blue transition-colors list-none flex items-center justify-between">
                  {job.title}
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {job.desc}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Career Center</h2>
          </div>
          <p className="text-slate-600 mb-6">Visit the Salt Lake City Human Resources page to learn about:</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 mb-6">
            {["Current Job Openings", "Compensation Guidelines", "Hiring Procedures", "Personnel Policies", "Salary Schedules", "City Benefits"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-slc-blue shrink-0" />
                {item}
              </div>
            ))}
          </div>
          <a href="https://www.slc.gov/hr/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-blue text-white rounded-lg text-sm font-medium hover:bg-slc-navy transition-colors" data-testid="link-career-center">
            Visit Career Center <ExternalLink className="w-3 h-3" />
          </a>
        </section>

        <section className="text-center">
          <h2 className="text-xl font-serif font-bold text-slc-navy mb-3">Employment Questions?</h2>
          <p className="text-slate-600 mb-4">If you have a question regarding employment opportunities or a current process, please email:</p>
          <a href="mailto:recruitment@slc.gov" className="inline-flex items-center gap-2 text-slc-blue hover:underline font-medium" data-testid="link-recruitment-email">
            <Mail className="w-4 h-4" /> recruitment@slc.gov
          </a>
        </section>

        <section className="bg-slc-navy rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-serif font-bold text-white mb-4">Ready to Make a Difference?</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-6">The Salt Lake City Police Department offers exciting and rewarding careers for both sworn and civilian personnel.</p>
          <a href="https://slcgov.wd1.myworkdayjobs.com/SLC" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3 bg-slc-gold text-slc-navy rounded-lg font-bold hover:bg-amber-400 transition-colors" data-testid="link-apply-now">
            Apply Now <ExternalLink className="w-4 h-4" />
          </a>
        </section>
      </div>

      <Footer />
    </div>
  );
}
