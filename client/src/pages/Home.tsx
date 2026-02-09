import { Navigation } from "@/components/Navigation";
import { Pillars } from "@/components/Pillars";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Bike, Users, BarChart3, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/hero-community.png" 
            alt="Officer with community" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slc-navy/90 via-slc-navy/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-white pt-20">
          <div className="max-w-3xl animate-in slide-in-from-left-10 duration-700 fade-in">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-blue-100 font-bold text-sm tracking-widest uppercase mb-6 backdrop-blur-sm">
              Established 1851
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight drop-shadow-lg text-white">
              Safe Neighborhoods,<br />
              <span className="text-blue-300">Strong Community.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed font-light max-w-2xl text-balance">
              Building trust through transparency, engagement, and professional service for every resident of Salt Lake City.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-slc-blue hover:bg-slc-blue/90 text-white rounded-full px-8 h-14 text-lg shadow-[0_0_20px_rgba(34,130,201,0.5)] transition-all hover:scale-105">
                File a Police Report
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 text-white rounded-full px-8 h-14 text-lg backdrop-blur-sm">
                Contact an Officer
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars & Mission Section */}
      <Pillars />

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-slc-navy mb-4">I Want To...</h2>
                    <p className="text-muted-foreground text-lg">Quick access to our most requested services.</p>
                </div>
                <Button variant="link" className="text-slc-blue hidden md:flex font-bold">View All Services <ArrowRight className="ml-2 w-4 h-4"/></Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { icon: FileText, title: "File a Report", desc: "Submit non-emergency reports online instantly.", href: "#" },
                    { icon: Bike, title: "Register Bike", desc: "Protect your property with free registration.", href: "#" },
                    { icon: FileText, title: "Request Records", desc: "Access GRAMA records and police reports.", href: "#" },
                    { icon: BarChart3, title: "View Crime Stats", desc: "Explore open data and neighborhood statistics.", href: "#" },
                ].map((service, i) => (
                    <Card key={i} className="group hover:border-slc-blue/50 transition-all duration-300 hover:shadow-lg cursor-pointer border-border/50 bg-slate-50/50">
                        <CardContent className="p-8">
                            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ring-1 ring-black/5">
                                <service.icon className="w-7 h-7 text-slc-blue" />
                            </div>
                            <h3 className="text-xl font-bold text-slc-navy mb-3 group-hover:text-slc-blue transition-colors">{service.title}</h3>
                            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{service.desc}</p>
                            <span className="text-sm font-bold text-slc-blue flex items-center">
                                Start Now <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-serif font-bold text-slc-navy">Latest Updates</h2>
                <Button variant="outline" className="rounded-full">View Newsroom</Button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="col-span-1 md:col-span-2 relative group overflow-hidden rounded-3xl h-[400px]">
                    <img src="/assets/hero-community.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="News feature" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-10">
                        <Badge className="bg-slc-blue hover:bg-slc-blue border-none self-start mb-4">Community Event</Badge>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Coffee with a Cop: Liberty Park</h3>
                        <p className="text-white/80 line-clamp-2">Join us this Thursday at Beans & Brews for open conversation and free coffee. Discuss neighborhood safety with your local officers.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    {[
                        { date: "March 25", title: "SLCPD Seeks Information on Burglary Series", cat: "Press Release" },
                        { date: "March 24", title: "Traffic Advisory: Downtown Marathon Route", cat: "Traffic" },
                        { date: "March 22", title: "Officer Recognition: Sgt. Pierce Service Award", cat: "Department News" },
                    ].map((news, i) => (
                        <Card key={i} className="flex-1 hover:border-slc-blue/30 transition-colors cursor-pointer border-transparent shadow-none bg-white">
                            <CardContent className="p-6 flex flex-col justify-center h-full">
                                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                                    <span className="text-slc-blue">{news.cat}</span>
                                    <span>•</span>
                                    <span>{news.date}</span>
                                </div>
                                <h4 className="text-lg font-bold text-slc-navy group-hover:text-slc-blue transition-colors">{news.title}</h4>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
          </div>
      </section>

      <Footer />
    </div>
  );
}
