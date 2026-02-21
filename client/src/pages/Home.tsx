import heroImage from "@assets/image_1771717698262.png";
import { Navigation } from "@/components/Navigation";
import { Pillars } from "@/components/Pillars";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, FileText, Bike, Users, BarChart3, ChevronRight, Search, Bell, AlertTriangle, MessageSquare, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { NewsArticle, Alert } from "@shared/schema";
import { format } from "date-fns";

export default function Home() {
  const { data: newsArticles = [] } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  const { data: activeAlerts = [] } = useQuery<Alert[]>({
    queryKey: ["/api/alerts"],
  });

  const featuredArticle = newsArticles.find(a => a.featured);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Navigation />
      
      {activeAlerts.map((alert) => (
        <div key={alert.id} className="bg-amber-50 border-b border-amber-200 px-4 py-3" data-testid={`alert-banner-${alert.id}`}>
          <div className="container mx-auto flex items-start md:items-center gap-3 text-amber-900 text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
              <p>
                <strong>{alert.message}</strong>
                {alert.linkText && alert.linkUrl && (
                  <> <a href={alert.linkUrl} className="underline font-bold hover:text-amber-700" data-testid={`alert-link-${alert.id}`}>{alert.linkText}</a></>
                )}
              </p>
          </div>
        </div>
      ))}

      <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
            <img 
                src={heroImage} 
                className="w-full h-full object-cover" 
                alt="Salt Lake City Police patrol vehicle on duty at dusk" 
            />
            <div className="absolute inset-0 bg-slc-navy/60"></div>
        </div>

        <div className="container mx-auto px-4 py-24 md:py-36 relative z-10 text-center">
            <img src="/logo.png" alt="SLCPD Badge" className="h-32 md:h-44 w-auto mx-auto mb-8 drop-shadow-xl" data-testid="img-hero-logo" />
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-slc-gold/20 border border-slc-gold/50 text-slc-gold text-xs font-bold tracking-widest uppercase backdrop-blur-md">
                Our People &bull; Our Community &bull; Our Future
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-black mb-6 tracking-tight text-white max-w-4xl mx-auto leading-[1.15]" data-testid="text-hero-title">
                Protecting Utah's Capital City
            </h1>
            <p className="text-white/85 text-xl max-w-2xl mx-auto leading-relaxed">
                <span className="font-bold text-white">Working together</span> to build a community where everyone is <span className="font-bold text-white">safe</span>, <span className="font-bold text-white">supported</span>, and <span className="font-bold text-white">accountable</span>.
            </p>
        </div>
      </section>

      <section className="bg-slc-navy py-8 border-b border-white/10">
        <div className="container mx-auto px-4">
            <div className="bg-white p-2 rounded-lg shadow-xl flex gap-2 max-w-xl mx-auto mb-6">
                <div className="relative grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <Input 
                        className="border-0 bg-transparent pl-10 h-12 text-lg placeholder:text-slate-400 text-slate-900 focus-visible:ring-0 focus-visible:ring-offset-0" 
                        placeholder="Search for reports, records, or services..." 
                        data-testid="input-search"
                    />
                </div>
                <Button className="h-12 px-8 bg-slc-blue hover:bg-slc-blue/90 text-white font-bold rounded-md" data-testid="button-search">
                    Search
                </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
                 {[
                    { label: "File a Report", icon: FileText },
                    { label: "Request Records", icon: FileText },
                    { label: "Join Our Team", icon: Users },
                    { label: "Bike Registry", icon: Bike },
                    { label: "Open Data", icon: BarChart3 },
                    { label: "Special Needs", icon: Heart },
                 ].map((action, i) => (
                     <a key={i} href="#" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg px-5 py-3 transition-colors group text-white" data-testid={`link-service-${i}`}>
                        <action.icon className="w-4 h-4 text-slc-gold group-hover:text-white transition-colors shrink-0" />
                        <span className="text-sm font-semibold">{action.label}</span>
                     </a>
                 ))}
            </div>
        </div>
      </section>

      <Pillars />

      <section className="relative py-20 overflow-hidden">
         <div className="absolute inset-0">
            <img src="/assets/feedback-bg.png" className="w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-slc-navy/80"></div>
         </div>
         <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
            <MessageSquare className="w-10 h-10 text-slc-gold mx-auto mb-4" />
            <h2 className="text-3xl font-serif font-bold text-white mb-4">Send Us Your Feedback</h2>
            <p className="text-white/80 leading-relaxed mb-8">
                Community feedback is important to the Police Department and is appreciated. Should you request to be contacted, we will be in touch within 3–5 days.
            </p>
            <a href="/community" className="inline-flex items-center gap-2 px-8 py-3 bg-slc-gold text-slc-navy rounded-lg font-bold hover:bg-amber-400 transition-colors" data-testid="link-feedback">
                Share Your Feedback <ArrowRight className="w-4 h-4" />
            </a>
         </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-serif font-bold text-slc-navy">Department News</h2>
                <Button variant="outline" data-testid="button-view-all-news">View All News</Button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
                {newsArticles.slice(0, 3).map((news) => (
                    <Card key={news.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-pointer" data-testid={`card-news-${news.id}`}>
                        <div className="h-48 bg-slate-200 w-full overflow-hidden">
                             <img 
                                src={news.imageUrl || "/assets/news-default.png"} 
                                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                                alt={news.title} 
                             />
                        </div>
                        <CardContent className="p-6">
                            <div className="text-xs font-bold text-slc-blue uppercase mb-2">{news.category} &bull; {format(new Date(news.publishedAt), "MMMM dd, yyyy")}</div>
                            <h3 className="text-lg font-bold text-slc-navy mb-3 line-clamp-2 group-hover:text-slc-blue transition-colors" data-testid={`text-news-title-${news.id}`}>{news.title}</h3>
                            <p className="text-slate-600 text-sm line-clamp-3 mb-4">{news.summary}</p>
                            <span className="text-sm font-bold text-slc-blue flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Read More <ChevronRight className="w-3 h-3" />
                            </span>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
