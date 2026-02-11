import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FileText, ExternalLink, Mail, Rss } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { NewsArticle } from "@shared/schema";
import { format } from "date-fns";

export default function Newsroom() {
  const { data: newsArticles = [] } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="relative min-h-[400px] md:min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slc-navy via-[#1a2557] to-[#0d1233]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
            Press & Media
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-newsroom-title">
            Newsroom
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            The latest <span className="font-bold text-white">news releases</span> and updates from the Salt Lake City Police Department.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl">

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-slc-navy flex items-center gap-2"><Rss className="w-4 h-4 text-slc-blue" /> Stay Updated</h2>
            <p className="text-sm text-slate-600">All news releases are posted here and at <a href="https://www.x.com/slcpd" target="_blank" rel="noopener noreferrer" className="text-slc-blue hover:underline">x.com/slcpd</a>.</p>
          </div>
          <div className="flex gap-3">
            <a href="mailto:PolicePRUnit@slc.gov" className="inline-flex items-center gap-1 px-4 py-2 bg-slc-blue text-white rounded-lg text-sm font-medium hover:bg-slc-navy" data-testid="link-media-contact">
              <Mail className="w-3 h-3" /> Media Contact
            </a>
            <a href="https://police.slc.gov/mediarequest/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-4 py-2 bg-white text-slc-navy rounded-lg text-sm font-medium border border-slate-200 hover:border-slc-blue" data-testid="link-media-request">
              Media Request Form <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {newsArticles.length > 0 ? (
          <div className="space-y-4">
            {newsArticles.map((article) => (
              <article key={article.id} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-slc-blue transition-colors" data-testid={`card-news-${article.id}`}>
                <div className="flex items-start gap-4">
                  {article.imageUrl && (
                    <div className="w-20 h-20 rounded-lg bg-slate-200 overflow-hidden shrink-0 hidden sm:block">
                      <img src={article.imageUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-slc-blue uppercase tracking-wider">{article.category}</span>
                      {article.featured && <span className="text-xs px-2 py-0.5 bg-slc-gold text-slc-navy rounded-full font-bold">Featured</span>}
                    </div>
                    <h3 className="text-lg font-bold text-slc-navy mb-1">{article.title}</h3>
                    <p className="text-sm text-slate-600 mb-2">{article.summary}</p>
                    <p className="text-xs text-slate-400">{format(new Date(article.publishedAt), "MMMM d, yyyy")}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No news articles available at this time.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
