import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BarChart3, AlertTriangle, Users, Eye, MapPin, ExternalLink, Info } from "lucide-react";
import { Link } from "wouter";

const POWERBI_CRIME_URL = "https://app.high.powerbigov.us/view?r=eyJrIjoiNGMyNGVmMGEtNzAxMS00Y2Q4LWI5YTMtNzFkZDMzYTNkNzc2IiwidCI6IjU4ZjFlM2ZhLTU4Y2ItNGNiNi04OGNjLWM5MWNhYzIwN2YxOCJ9";
const POWERBI_CALLS_URL = "https://app.powerbigov.us/view?r=eyJrIjoiZTkwZDQ3NTktMWNlOS00OWUwLWE0NDUtMmZmMWNlZTYyYjRmIiwidCI6IjlmYTJjOTUyLWRkNTAtNGIwNi1iYTZhLTRiOWJkN2FkZGEwMyJ9";

export default function CrimeStatistics() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Open Data
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-crime-stats-title">
            Crime Statistics
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Search <span className="font-bold text-white">crime statistics data</span> for the Salt Lake City area by district, area, crime type, and date range.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-7xl space-y-12">

        <section>
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Crime Dashboard</h2>
          </div>
          <p className="text-slate-600 mb-6">Use the filters below to explore crime data by year, month, and area. The dashboard is interactive — click on charts and data points for more detail.</p>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <iframe
              title="SLCPD Crime Statistics Dashboard"
              src={POWERBI_CRIME_URL}
              className="w-full border-0"
              style={{ height: "820px" }}
              allowFullScreen
              data-testid="iframe-crime-dashboard"
            />
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Calls for Service</h2>
          </div>
          <p className="text-slate-600 mb-6">View calls for police service received over the last 48 hours that have been cleared by a responding officer. All information is preliminary and subject to change.</p>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <iframe
              title="SLCPD Calls for Service Dashboard"
              src={POWERBI_CALLS_URL}
              className="w-full border-0"
              style={{ height: "820px" }}
              allowFullScreen
              data-testid="iframe-calls-dashboard"
            />
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all" data-testid="card-community-council">
            <div className="w-10 h-10 rounded-lg bg-slc-navy/5 flex items-center justify-center mb-3">
              <MapPin className="w-5 h-5 text-slc-blue" />
            </div>
            <h3 className="font-bold text-slc-navy mb-2">What's My Community Council?</h3>
            <p className="text-sm text-slate-600 mb-3">Find your Community Council district using the interactive map.</p>
            <a href="https://slcgov.maps.arcgis.com/apps/instant/lookup/index.html?appid=e51eab2f279849739b952e8bea7d7530" target="_blank" rel="noopener noreferrer" className="text-sm text-slc-blue hover:underline flex items-center gap-1">
              View Interactive Map <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all" data-testid="card-liaison-officer">
            <div className="w-10 h-10 rounded-lg bg-slc-navy/5 flex items-center justify-center mb-3">
              <Users className="w-5 h-5 text-slc-blue" />
            </div>
            <h3 className="font-bold text-slc-navy mb-2">Community Liaison Officers</h3>
            <p className="text-sm text-slate-600 mb-3">If you have a problem in your neighborhood — from graffiti to loud parties — your Community Liaison Officer is ready to help.</p>
            <Link href="/community" className="text-sm text-slc-blue hover:underline flex items-center gap-1">
              Learn More →
            </Link>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all" data-testid="card-neighborhood-watch">
            <div className="w-10 h-10 rounded-lg bg-slc-navy/5 flex items-center justify-center mb-3">
              <Eye className="w-5 h-5 text-slc-blue" />
            </div>
            <h3 className="font-bold text-slc-navy mb-2">Neighborhood Watch</h3>
            <p className="text-sm text-slate-600 mb-3">Get to know your neighbors and form a Neighborhood Watch Group to help reduce crime in your area.</p>
            <Link href="/community" className="text-sm text-slc-blue hover:underline flex items-center gap-1">
              Get Involved →
            </Link>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <Info className="w-6 h-6 text-slc-blue" />
            <h2 className="text-xl font-serif font-bold text-slc-navy">Important Information</h2>
          </div>

          <div>
            <h3 className="font-bold text-slc-navy text-sm mb-1">Disclaimer</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Crime Statistics accessible on this page are preliminary figures for general situational awareness and trend purposes only. Although SLCPD utilizes the National Incident Based Reporting System (NIBRS), the data displayed on this page shows summary information for all offenses within areas and time periods as selected by the user. Figures do not account for the number of individual victims, offenders, arrestees, etc.</p>
          </div>

          <div>
            <h3 className="font-bold text-slc-navy text-sm mb-1">Accuracy</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Although every reasonable effort is made to verify data, accuracy is subject to the constraints of the report generation process as well as the manner, format, point in time of any query and the policy in force at the time. Also, follow-up investigations frequently change crime classifications.</p>
          </div>

          <div>
            <h3 className="font-bold text-slc-navy text-sm mb-1">Liability</h3>
            <p className="text-sm text-slate-600 leading-relaxed">The Salt Lake City Police Department accepts no liability for decisions made — or not made — by any users based on information herein.</p>
          </div>

          <p className="text-xs text-slate-400 italic">Remember, crime statistics only tell part of the story in any neighborhood.</p>
        </section>

        <div className="text-center">
          <Link href="/transparency" className="text-slc-blue hover:underline text-sm font-medium" data-testid="link-back-transparency">← Back to Transparency</Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
