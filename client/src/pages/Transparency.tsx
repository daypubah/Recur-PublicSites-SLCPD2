import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BarChart3, Phone as PhoneCall, Clock, Database, ExternalLink, Shield, FileText, Scale } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { NewsArticle } from "@shared/schema";
import { format } from "date-fns";

const openDataLinks = [
  { title: "Crime Statistics", desc: "Search crime statistics data for the Salt Lake City area.", href: "https://police.slc.gov/open-data/crimestatistics/", icon: BarChart3 },
  { title: "Calls for Service", desc: "View calls for service data through the Power BI dashboard.", href: "https://app.powerbigov.us/view?r=eyJrIjoiZTkwZDQ3NTktMWNlOS00OWUwLWE0NDUtMmZmMWNlZTYyYjRmIiwidCI6IjlmYTJjOTUyLWRkNTAtNGIwNi1iYTZhLTRiOWJkN2FkZGEwMyJ9", icon: PhoneCall },
  { title: "Response Times", desc: "Review response time data for police services.", href: "https://police.slc.gov/open-data/response-times/", icon: Clock },
];

export default function Transparency() {
  const { data: newsArticles = [] } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="bg-slc-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-black mb-4" data-testid="text-transparency-title">Transparency</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">SLCPD is committed to an open and transparent business model. We believe in intelligence-led policing and providing clear, accessible data to the community.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl space-y-20">

        <section>
          <div className="flex items-center gap-3 mb-2">
            <Database className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Open Data</h2>
          </div>
          <p className="text-slate-600 mb-8">SLCPD subscribes to and is in partnership with the Open Data Initiative and the Data Driven Justice Committees. We provide crime statistics, use-of-force trends, calls for service data, and weekly CompStat reports available to search at any time.</p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {openDataLinks.map((l, i) => (
              <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-slc-blue hover:shadow-md transition-all group" data-testid={`link-opendata-${i}`}>
                <div className="w-10 h-10 rounded-lg bg-slc-navy flex items-center justify-center mb-3">
                  <l.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-slc-navy flex items-center gap-1">{l.title} <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-slc-blue" /></h3>
                <p className="text-sm text-slate-600 mt-1">{l.desc}</p>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a href="https://www.whitehouse.gov/the-press-office/2016/06/30/fact-sheet-launching-data-driven-justice-initiative-disrupting-cycle" target="_blank" rel="noopener noreferrer" className="text-xs text-slc-blue hover:underline flex items-center gap-1">Data-Driven Justice Initiative <ExternalLink className="w-3 h-3" /></a>
            <a href="https://obamawhitehouse.archives.gov/open" target="_blank" rel="noopener noreferrer" className="text-xs text-slc-blue hover:underline flex items-center gap-1">Open Government Initiative <ExternalLink className="w-3 h-3" /></a>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Internal Affairs</h2>
          </div>
          <p className="text-slate-600 mb-6">The Internal Affairs Unit is responsible for investigating complaints against department employees and ensuring adherence to departmental policies and procedures.</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-100">
              <h3 className="font-bold text-slc-navy mb-3">File Feedback</h3>
              <p className="text-sm text-slate-600 mb-4">Community feedback is important to the Police Department and is appreciated. Let us know about exceptional service or concerns.</p>
              <div className="flex flex-wrap gap-3">
                <a href="https://forms.office.com/Pages/ResponsePage.aspx?id=Usmin1DdBku6akub163aAw6Jdux_cINCqlEmMRkGqxFUN0I5VU9IRFBaQ1pUWEQ0QVVTRkVBQzBNVC4u" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700" data-testid="link-ia-compliment">Compliment <ExternalLink className="w-3 h-3" /></a>
                <a href="https://forms.office.com/g/yBAnfLzLgv" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700" data-testid="link-ia-complaint">Complaint <ExternalLink className="w-3 h-3" /></a>
              </div>
              <p className="text-xs text-slate-400 mt-3">For urgent matters, call (801) 799-3351</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-100">
              <h3 className="font-bold text-slc-navy mb-3">Civilian Review Board</h3>
              <p className="text-sm text-slate-600">The independent Civilian Review Board reviews Internal Affairs investigations and findings. Their reports are published to ensure transparency and accountability in policing.</p>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-2">
            <Scale className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Records & Accountability</h2>
          </div>
          <p className="text-slate-600 mb-6">Access police records through the Government Records Access and Management Act (GRAMA).</p>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <p className="text-sm text-slate-600">Submit a GRAMA request online or in person to receive police reports, traffic accident reports, and other public records.</p>
            </div>
            <a href="https://saltlakecityut.justfoia.com/publicportal/home/newrequest" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slc-blue text-white rounded-lg text-sm font-medium hover:bg-slc-navy transition-colors" data-testid="link-grama">
              Submit GRAMA Request <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-6 h-6 text-slc-blue" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy">Recent News</h2>
          </div>
          {newsArticles.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-4">
              {newsArticles.slice(0, 3).map((article) => (
                <div key={article.id} className="bg-slate-50 rounded-xl p-6 border border-slate-200" data-testid={`card-news-${article.id}`}>
                  <span className="text-xs font-medium text-slc-blue uppercase tracking-wider">{article.category}</span>
                  <h3 className="font-bold text-slc-navy mt-1 mb-2">{article.title}</h3>
                  <p className="text-sm text-slate-600 line-clamp-3">{article.summary}</p>
                  <p className="text-xs text-slate-400 mt-3">{format(new Date(article.publishedAt), "MMMM d, yyyy")}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-center">No news articles available.</p>
          )}
          <div className="text-center mt-6">
            <Link href="/news" className="text-slc-blue hover:underline text-sm font-medium" data-testid="link-all-news">View All News →</Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
