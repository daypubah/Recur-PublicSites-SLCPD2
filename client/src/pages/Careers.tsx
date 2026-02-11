import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Shield, Users, Briefcase, ExternalLink, Mail, ChevronDown, CheckCircle2, DollarSign, Heart, HelpCircle, ClipboardList, Star } from "lucide-react";

const civilianJobs = [
  { title: "Community Response Specialist", desc: "Performs various non-emergency, low-hazard duties both in the office and in the field. Interacts with the public under the supervision of a police supervisor." },
  { title: "Crime Scene Technician", desc: "Provides crime scene processing and evidence collection, particularly in fingerprints, photographs, and physical evidence. Requires a bachelor's degree in Forensic Science or related field. Includes shift work and frequent overtime." },
  { title: "Evidence Technician", desc: "Performs specialized clerical work including properly securing, storing, and disposing of seized evidence and property. Requires a High School diploma and ability to maintain confidentiality." },
  { title: "Records Technician", desc: "Processes and maintains police reports and records through computer-aided dispatch. Assists officers and the public in relation to police records. Distributes reports and inter-departmental mail." },
  { title: "Office Technician", desc: "Performs varied secretarial work including typing, word processing, filing, scheduling, preparing reports, and transcribing. Requires two years paid office experience." },
];

const specialtySquads = [
  "Airport Division", "Training Division", "Motor Squad", "Bike Patrol",
  "Bomb Squad", "Detective Division", "Gang Unit", "Homicide Unit",
  "Intelligence Division", "K9 Squad", "Narcotics Task Force", "SWAT Team",
];

const minimumRequirements = [
  "Passing NPOST results required at time of physical agility test (may take up to 4 weeks for results)",
  "High school graduation or GED",
  "US Citizen or lawful permanent resident for at least 5 years with legal work authorization",
  "At least 21 years old at time of certification",
  "Successful completion of examination process (physical agility, written, oral board, background, truth verification, psychological, medical)",
  "Graduation from POST Academy within 6 months of hire",
  "Considerable human relations and communications skills",
  "Ability to work independently, make critical decisions",
  "Valid Utah Driver License or ability to obtain within 30 days",
];

const hiringPhases = [
  { title: "Application", desc: "Submit online application and resume. NPOST results required at physical agility test." },
  { title: "Physical Agility Test", desc: "Push-ups, plank, vertical jump, 1.5-mile run. Photo ID required." },
  { title: "Oral Board Interview", desc: "Series of interview questions for top-ranked candidates." },
  { title: "Background Investigation & Truth Verification", desc: "Employment, driving, drug history, financial responsibility, family/neighbor/friend interviews." },
  { title: "Psychological Examination", desc: "Thorough exam (not measuring mental health)." },
  { title: "Chief's Interview & Medical Exam", desc: "Final interview, conditional offer, medical exam with drug screen." },
];

const salaryData = [
  { years: "Entry", base: "$36.69", afternoon: "$37.61", graveyard: "$38.52" },
  { years: "2", base: "$38.89", afternoon: "$39.86", graveyard: "$40.83" },
  { years: "4", base: "$41.23", afternoon: "$42.26", graveyard: "$43.29" },
  { years: "6", base: "$43.71", afternoon: "$44.80", graveyard: "$45.90" },
  { years: "8", base: "$46.32", afternoon: "$47.48", graveyard: "$48.64" },
  { years: "10", base: "$49.10", afternoon: "$50.33", graveyard: "$51.56" },
  { years: "12", base: "$52.05", afternoon: "$53.35", graveyard: "$54.65" },
];

const benefits = [
  "Take home vehicles",
  "All equipment provided",
  "Competitive salary",
  "Lateral Entry Program (year-for-year credit up to 12 years)",
  "Career path incentive pay",
  "Merit increases",
  "Overtime for special events",
  "13 paid holidays per year",
  "Retirement/Pension Plans",
  "Medical Insurance + HSA or Flex Account",
  "Dental Insurance",
  "Parental Leave",
  "Paid time off",
  "Tuition Reimbursement up to $4,000/year",
  "Dedicated Wellness Clinic for employees and families",
  "Discounted Auto/Home/Pet Insurance",
  "Employee Assistance Program",
  "Training and Development (over 2,000 courses)",
];

const faqs = [
  { q: "Must I already be certified?", a: "No. You do not need to be certified prior to applying." },
  { q: "What are my chances of getting hired?", a: "It depends on openings and number of candidates. Factors include budget, retirements, and other staffing needs." },
  { q: "How is each candidate ranked?", a: "Based on a number of factors including exam scores and interview performance." },
  { q: "What is it like working for SLCPD?", a: "SLCPD is committed to Community Oriented Policing (COP). It's the largest department in Utah with 569 sworn officers. Officers work four 10-hour shifts per week. Two gyms, an indoor shooting range, and a take-home car program are available." },
  { q: "What happens if I am hired?", a: "Police Academy begins day one and runs 40 hours per week, Monday through Thursday, for approximately 26 weeks. Recruits are paid salary during the academy. You must maintain an 80% average on tests." },
  { q: "Is there a probationary period?", a: "Yes, 18 months. You must reimburse uniforms and equipment if you resign during probation." },
  { q: "What can I expect during the academy?", a: "Approximately 832 hours of instruction covering constitutional law, state law, use of force, defensive tactics, emergency vehicle operation, and weapons training. After the academy, you'll complete an 18-week Field Training Program with at least 4 different training officers. You are then certified as a solo patrol officer." },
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
            <p className="text-slate-600 mb-4">Police officers have the ability to work several different specialized assignments during their career. Many career opportunities are available within the department.</p>
            <div className="mb-6">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Specialty Assignments</p>
              <div className="flex flex-wrap gap-1.5">
                {specialtySquads.map((squad) => (
                  <span key={squad} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-full border border-slate-200">
                    {squad}
                  </span>
                ))}
              </div>
            </div>
            <a href="#hiring-process" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-navy text-white rounded-lg text-sm font-medium hover:bg-slc-blue transition-colors" data-testid="link-sworn-careers">
              View Hiring Process <ChevronDown className="w-3 h-3" />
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

        <section data-testid="section-requirements">
          <div className="flex items-center gap-3 mb-6">
            <ClipboardList className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Minimum Requirements</h2>
          </div>
          <p className="text-slate-500 text-sm mb-6 uppercase tracking-wide font-bold">Entry Level Police Officer</p>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8">
            <ol className="space-y-4">
              {minimumRequirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-slc-navy text-white text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-slate-700 leading-relaxed">{req}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="hiring-process" data-testid="section-hiring-process">
          <div className="flex items-center gap-3 mb-8">
            <Star className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">The Hiring Process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hiringPhases.map((phase, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-md transition-all relative" data-testid={`phase-${i + 1}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-slc-navy text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="font-serif font-bold text-slc-navy text-sm leading-tight">{phase.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <a
              href="https://slcgov.wd1.myworkdayjobs.com/en-US/SLC/details/Entry-Level-Police-Officer_JR5584"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-slc-gold text-slc-navy rounded-lg font-bold hover:bg-amber-400 transition-colors"
              data-testid="link-apply-officer"
            >
              Apply for Entry-Level Police Officer <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        <section data-testid="section-wages">
          <div className="flex items-center gap-3 mb-6">
            <DollarSign className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Wages & Salary</h2>
          </div>
          <p className="text-slate-500 text-sm mb-6 uppercase tracking-wide font-bold">Current Pay — FY2025-26 (Hourly Rates)</p>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-testid="table-salary">
                <thead>
                  <tr className="bg-slc-navy text-white">
                    <th className="px-4 py-3 text-left font-semibold">Years of Service</th>
                    <th className="px-4 py-3 text-right font-semibold">Base Pay</th>
                    <th className="px-4 py-3 text-right font-semibold">Afternoon (+2.5%)</th>
                    <th className="px-4 py-3 text-right font-semibold">Graveyard (+5%)</th>
                  </tr>
                </thead>
                <tbody>
                  {salaryData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                      <td className="px-4 py-3 font-medium text-slc-navy">{row.years}</td>
                      <td className="px-4 py-3 text-right text-slate-700">{row.base}</td>
                      <td className="px-4 py-3 text-right text-slate-700">{row.afternoon}</td>
                      <td className="px-4 py-3 text-right text-slate-700">{row.graveyard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="font-serif font-bold text-slc-navy mb-3">Personal Leave</h3>
              <p className="text-sm text-slate-500 mb-3">Granted November 1 each year</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex justify-between"><span>Less than 6 months</span><span className="font-medium">40 hours</span></li>
                <li className="flex justify-between"><span>6–24 months</span><span className="font-medium">60 hours</span></li>
                <li className="flex justify-between"><span>Over 24 months</span><span className="font-medium">80 hours</span></li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="font-serif font-bold text-slc-navy mb-3">Vacation Accrual</h3>
              <p className="text-sm text-slate-500 mb-3">Hours earned biweekly</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex justify-between"><span>0–3 years</span><span className="font-medium">3.73 hrs</span></li>
                <li className="flex justify-between"><span>4–6 years</span><span className="font-medium">4.42 hrs</span></li>
                <li className="flex justify-between"><span>7–9 years</span><span className="font-medium">4.81 hrs</span></li>
                <li className="flex justify-between"><span>10–12 years</span><span className="font-medium">5.54 hrs</span></li>
                <li className="flex justify-between"><span>13–15 years</span><span className="font-medium">6.15 hrs</span></li>
                <li className="flex justify-between"><span>16–19 years</span><span className="font-medium">6.77 hrs</span></li>
                <li className="flex justify-between"><span>20+ years</span><span className="font-medium">7.69 hrs</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section data-testid="section-benefits">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Benefits</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-testid="section-faqs">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3 max-w-4xl mx-auto">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-slate-50 rounded-xl border border-slate-200 group" data-testid={`faq-${i}`}>
                <summary className="px-6 py-4 cursor-pointer font-medium text-slc-navy hover:text-slc-blue transition-colors list-none flex items-center justify-between">
                  {faq.q}
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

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
          <a href="https://slcgov.wd1.myworkdayjobs.com/en-US/SLC/details/Entry-Level-Police-Officer_JR5584" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3 bg-slc-gold text-slc-navy rounded-lg font-bold hover:bg-amber-400 transition-colors" data-testid="link-apply-now">
            Apply Now <ExternalLink className="w-4 h-4" />
          </a>
        </section>
      </div>

      <Footer />
    </div>
  );
}