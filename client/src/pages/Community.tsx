import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Coffee, Users, Compass, Eye, Zap, HeartHandshake, Brain, Building, ThumbsUp, ThumbsDown, ExternalLink, Phone, Mail, MapPin, Clock, ChevronDown, Shield, Car } from "lucide-react";
import { useState } from "react";

const cloOfficers = [
  { name: "Det. Eldon Oliver", districts: "Districts 1, 2", phone: "385-549-9262", email: "eldon.oliver@slcgov.com" },
  { name: "Det. Marie Stewart", districts: "Districts 3, 4", phone: "801-799-3012", email: "marie.stewart@slcgov.com" },
  { name: "Det. Sam Fallows", districts: "Districts 5, 6, 7", phone: "801-799-3625", email: "samuel.fallows@slcgov.com" },
  { name: "Det. Ezra Bitseedy", districts: "Business Community", phone: "801-799-3674", email: "ezra.bitseedy@slcgov.com" },
];

const coffeeLocations = [
  { date: "Jan 18", location: "Culpa Coffee", address: "77 W 200 S", time: "10–11:30am" },
  { date: "Mar 22", location: "Beans and Brews", address: "2707 S Highland Dr", time: "10–11:30am" },
  { date: "Apr 2", location: "Starbucks inside Target", address: "1110 S 300 W", time: "10–11:30am" },
  { date: "May 14", location: "Starbucks", address: "80 S Main", time: "10–11:30am" },
  { date: "Jun 26", location: "Rockwell Ice Cream", address: "115 S Regent", time: "5–6pm" },
  { date: "Jul 25", location: "Sweetaly Gelato", address: "1527 S 1500 E", time: "4–6pm" },
  { date: "Sep 25", location: "Publik Ed's", address: "210 S University", time: "8–9:30am" },
];

const cccTeams = [
  { name: "Community Connection Team", desc: "Case workers and social workers serving as liaisons between front-line police work and the community. Services include triage, short-term therapeutic intervention, care coordination, housing navigation, and behavioral health system navigation.", icon: HeartHandshake, color: "bg-blue-50" },
  { name: "HOST (Homeless Outreach Service Team)", desc: "A proactive and collaborative effort to move the community into a partnership with the police and homeless service providers to connect homeless individuals with social services and resources.", icon: Building, color: "bg-green-50" },
  { name: "CIT (Crisis Intervention Team)", desc: "Specially trained law enforcement officers with tactics to effectively deal with situations involving people experiencing a mental health crisis. Officers are trained to identify characteristics of various mental disorders and provide safer interventions.", icon: Brain, color: "bg-purple-50" },
];

type ProgramKey = "coffee" | "clo" | "explorers" | "watch" | "speed";

export default function Community() {
  const [openProgram, setOpenProgram] = useState<ProgramKey | null>(null);

  const toggle = (key: ProgramKey) => {
    setOpenProgram(openProgram === key ? null : key);
  };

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

          <div className="space-y-4">

            {/* Coffee with a Cop */}
            <div className="rounded-xl border border-slate-200 overflow-hidden" data-testid="card-program-0">
              <button
                onClick={() => toggle("coffee")}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                data-testid="button-toggle-coffee"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy flex-1 text-lg">Coffee with a Cop</h3>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openProgram === "coffee" ? "rotate-180" : ""}`} />
              </button>
              {openProgram === "coffee" && (
                <div className="px-5 pb-6 pt-0 border-t border-slate-100">
                  <p className="text-slate-600 leading-relaxed mt-4 mb-6">
                    Coffee with a Cop is an opportunity for the public to meet with officers in a comfortable environment and talk about any subject — from crime trends to neighborhood nuisance issues, public safety management to how to join our team.
                  </p>

                  <h4 className="font-semibold text-slc-navy mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> 2024 Locations
                  </h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                    {coffeeLocations.map((loc, i) => (
                      <div key={i} className="bg-amber-50 rounded-lg p-3 border border-amber-100" data-testid={`card-coffee-location-${i}`}>
                        <p className="text-xs font-bold text-amber-700 mb-1">{loc.date}</p>
                        <p className="text-sm font-semibold text-slc-navy">{loc.location}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" /> {loc.address}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {loc.time}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 flex flex-wrap gap-4 items-center text-sm">
                    <span className="font-semibold text-slc-navy">Contact:</span>
                    <span className="flex items-center gap-1.5 text-slate-600"><Phone className="w-3.5 h-3.5" /> (801) 799-3367</span>
                    <a href="mailto:SLCPDOutreach@slc.gov" className="flex items-center gap-1.5 text-slc-blue hover:underline"><Mail className="w-3.5 h-3.5" /> SLCPDOutreach@slc.gov</a>
                  </div>
                </div>
              )}
            </div>

            {/* Community Liaison Officers */}
            <div className="rounded-xl border border-slate-200 overflow-hidden" data-testid="card-program-1">
              <button
                onClick={() => toggle("clo")}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                data-testid="button-toggle-clo"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy flex-1 text-lg">Community Liaison Officers</h3>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openProgram === "clo" ? "rotate-180" : ""}`} />
              </button>
              {openProgram === "clo" && (
                <div className="px-5 pb-6 pt-0 border-t border-slate-100">
                  <p className="text-slate-600 leading-relaxed mt-4 mb-6">
                    The Salt Lake City Police Department has special officers devoted to grassroots problem-solving within the community. The Community Liaison Officers attend monthly community council meetings within the City's seven City Council Districts. While these officers share and receive a lot of information at these meetings, it is daily interaction with residents that fosters the trust necessary to tackle public safety issues together. If you have a problem in your neighborhood—from graffiti to loud parties, drug dealers to gangs—your Community Liaison Officer is ready to connect you with the law enforcement and community resources necessary to address the issue.
                  </p>

                  <h4 className="font-semibold text-slc-navy mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Your Community Liaison Officers
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {cloOfficers.map((officer, i) => (
                      <div key={i} className="bg-blue-50 rounded-lg p-4 border border-blue-100" data-testid={`card-clo-officer-${i}`}>
                        <p className="font-semibold text-slc-navy">{officer.name}</p>
                        <p className="text-sm text-slc-blue font-medium mt-1">{officer.districts}</p>
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-slate-600 flex items-center gap-1.5">
                            <Phone className="w-3 h-3" /> {officer.phone}
                          </p>
                          <a href={`mailto:${officer.email}`} className="text-xs text-slc-blue hover:underline flex items-center gap-1.5">
                            <Mail className="w-3 h-3" /> {officer.email}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://slcgov.maps.arcgis.com/apps/instant/lookup/index.html?appid=e51eab2f279849739b952e8bea7d7530"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-navy text-white rounded-lg text-sm font-medium hover:bg-slc-navy/90 transition-colors"
                    data-testid="link-district-map"
                  >
                    <MapPin className="w-4 h-4" /> Find Your District <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            {/* Law Enforcement Explorers */}
            <div className="rounded-xl border border-slate-200 overflow-hidden" data-testid="card-program-2">
              <button
                onClick={() => toggle("explorers")}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                data-testid="button-toggle-explorers"
              >
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Compass className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy flex-1 text-lg">Law Enforcement Explorers</h3>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openProgram === "explorers" ? "rotate-180" : ""}`} />
              </button>
              {openProgram === "explorers" && (
                <div className="px-5 pb-6 pt-0 border-t border-slate-100">
                  <p className="text-slate-600 leading-relaxed mt-4 mb-4">
                    The Law Enforcement Explorer Program is a specialized Post of Learning for Life. Post #2471, which is sponsored by the Salt Lake City Police Department, is open to young men and women from the ages of 14 to 20. It provides hands-on learning about law enforcement careers through practical experiences and community involvement.
                  </p>

                  <div className="bg-green-50 rounded-lg p-4 border border-green-100 text-sm text-slate-600">
                    <p className="font-semibold text-slc-navy mb-1">Interested in joining?</p>
                    <p>Contact the Community Outreach Unit at <span className="font-medium">(801) 799-3367</span> or email <a href="mailto:SLCPDOutreach@slc.gov" className="text-slc-blue hover:underline">SLCPDOutreach@slc.gov</a> for more information.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Neighborhood Watch */}
            <div className="rounded-xl border border-slate-200 overflow-hidden" data-testid="card-program-3">
              <button
                onClick={() => toggle("watch")}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                data-testid="button-toggle-watch"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy flex-1 text-lg">Neighborhood Watch</h3>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openProgram === "watch" ? "rotate-180" : ""}`} />
              </button>
              {openProgram === "watch" && (
                <div className="px-5 pb-6 pt-0 border-t border-slate-100">
                  <p className="text-slate-600 leading-relaxed mt-4 mb-4">
                    Neighborhood Watch is one of the most effective and least expensive ways to prevent crime and reduce fear. It fights the isolation that crime both creates and feeds upon. It forges bonds among area residents; helps reduce burglaries, robberies and car prowls; and improves relations between law enforcement and the community. Any community resident can join and learn how to make their homes more secure, watch out for each other and the neighborhood, and report activities that raise their suspicions. You may form a Neighborhood Watch group around any geographical unit: a block, apartment complex or business area.
                  </p>

                  <div className="bg-purple-50 rounded-lg p-4 border border-purple-100 mb-4">
                    <h4 className="font-semibold text-slc-navy mb-2">How to Get Started</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      To form a Neighborhood Watch group, contact the Police Department's Neighborhood Watch Coordinator at <span className="font-medium">(801) 799-3367</span>. The Coordinator will provide you with a Neighborhood Watch guide and explain how to get your group started.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-slc-navy mb-2">Available Resources</h4>
                    <p className="text-sm text-slate-600">The following resources are available from the Neighborhood Watch Coordinator:</p>
                    <ul className="text-sm text-slate-600 mt-2 space-y-1 list-disc list-inside">
                      <li>Meeting flier</li>
                      <li>Neighborhood Watch brochure</li>
                      <li>Home security checklist</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 flex flex-wrap gap-4 items-center text-sm">
                    <span className="font-semibold text-slc-navy">Contact:</span>
                    <span className="flex items-center gap-1.5 text-slate-600"><Phone className="w-3.5 h-3.5" /> (801) 799-3367</span>
                    <a href="mailto:SLCPDOutreach@slcgov.com" className="flex items-center gap-1.5 text-slc-blue hover:underline"><Mail className="w-3.5 h-3.5" /> SLCPDOutreach@slcgov.com</a>
                  </div>
                </div>
              )}
            </div>

            {/* SpeedWatch SLC */}
            <div className="rounded-xl border border-slate-200 overflow-hidden" data-testid="card-program-4">
              <button
                onClick={() => toggle("speed")}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                data-testid="button-toggle-speed"
              >
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-slc-navy" />
                </div>
                <h3 className="font-bold text-slc-navy flex-1 text-lg">SpeedWatch SLC</h3>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openProgram === "speed" ? "rotate-180" : ""}`} />
              </button>
              {openProgram === "speed" && (
                <div className="px-5 pb-6 pt-0 border-t border-slate-100">
                  <p className="text-slate-600 leading-relaxed mt-4 mb-4">
                    One of the top complaints received by SLCPD comes from residents who say people speed through their neighborhoods. SpeedWatchSLC aims to help educate the public about this important public safety issue.
                  </p>

                  <div className="bg-red-50 rounded-lg p-4 border border-red-100 mb-4">
                    <h4 className="font-semibold text-slc-navy mb-2 flex items-center gap-2">
                      <Car className="w-4 h-4" /> Motors Unit
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Motors consists of many well-trained motorcycle riders who are responsible for traffic enforcement throughout the City. The motorcycle squad utilizes BMW and Harley-Davidson motorcycles, which enable the officers to move freely through congested traffic and more effectively accomplish their mission. The unit deploys City-wide to address major traffic concerns, and it responds to citizen complaints in neighborhoods. Motors officers educate the public about safe driving while enforcing the laws.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-slc-navy mb-2">Request Enforcement in Your Area</h4>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      To request enforcement in your area, send an email to <a href="mailto:SLCPDMotor@slc.gov" className="text-slc-blue hover:underline font-medium">SLCPDMotor@slc.gov</a>. Be sure to include:
                    </p>
                    <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">
                      <li>Address of traffic issue</li>
                      <li>Nature of traffic issue (e.g., speeding, cars that run stop lights, crosswalk issues, etc.)</li>
                      <li>General time issue occurs</li>
                      <li>Phone number or email address if you'd like a response</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 flex flex-wrap gap-4 items-center text-sm">
                    <span className="font-semibold text-slc-navy">Contact Motors Unit:</span>
                    <a href="mailto:SLCPDMotor@slc.gov" className="flex items-center gap-1.5 text-slc-blue hover:underline"><Mail className="w-3.5 h-3.5" /> SLCPDMotor@slc.gov</a>
                  </div>
                </div>
              )}
            </div>

            {/* Community Outreach Unit contact card */}
            <div className="rounded-xl p-6 border bg-slate-50 border-slate-200 flex flex-col sm:flex-row gap-4 items-center justify-center text-center sm:text-left" data-testid="card-program-outreach">
              <Phone className="w-8 h-8 text-slc-blue flex-shrink-0" />
              <div>
                <h3 className="font-bold text-slc-navy mb-1">Community Outreach Unit</h3>
                <p className="text-sm text-slate-600 mb-1">For all community engagement inquiries</p>
                <p className="text-sm font-medium text-slc-navy">(801) 799-3367</p>
                <a href="mailto:SLCPDOutreach@slc.gov" className="text-xs text-slc-blue hover:underline">SLCPDOutreach@slc.gov</a>
              </div>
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
