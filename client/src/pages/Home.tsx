import { Navigation } from "@/components/Navigation";
import { Pillars } from "@/components/Pillars";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, FileText, Bike, Users, BarChart3, ChevronRight, Search, Bell, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Navigation />
      
      {/* Alert Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
        <div className="container mx-auto flex items-start md:items-center gap-3 text-amber-900 text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
            <p><strong>Traffic Advisory:</strong> Marathon route closures in downtown area this Sunday. <a href="#" className="underline font-bold hover:text-amber-700">View Map</a></p>
        </div>
      </div>

      {/* Utility Hero Section */}
      <section className="bg-slc-navy relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-slc-blue rounded-full blur-3xl"></div>
            <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
             
             {/* Left Column: Search & Utility */}
             <div className="text-white space-y-8">
                <div>
                    <div className="inline-block px-3 py-1 mb-4 rounded-full bg-white/20 border border-white/40 text-blue-100 text-xs font-bold tracking-widest uppercase backdrop-blur-md">
                        Our Community • Our People • Our Future
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif font-black mb-4 tracking-tight leading-tight text-white">
                        Protecting Utah's Capital City by Serving with <span className="text-blue-300">Strength and Purpose.</span>
                    </h1>
                    <p className="text-white/80 text-lg max-w-xl leading-relaxed">
                        Working together to build a community where everyone is safe, supported, and accountable.
                    </p>
                </div>

                {/* Search Box */}
                <div className="bg-white p-2 rounded-lg shadow-xl max-w-xl flex gap-2">
                    <div className="relative grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <Input 
                            className="border-0 bg-transparent pl-10 h-12 text-lg placeholder:text-slate-400 text-slate-900 focus-visible:ring-0 focus-visible:ring-offset-0" 
                            placeholder="Search for reports, records, or services..." 
                        />
                    </div>
                    <Button className="h-12 px-8 bg-slc-blue hover:bg-slc-blue/90 text-white font-bold rounded-md">
                        Search
                    </Button>
                </div>

                {/* Quick Actions Grid */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-4">Most Requested Services</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                         {[
                            { label: "File a Report", icon: FileText },
                            { label: "Request Records", icon: Users },
                            { label: "Crime Stats", icon: BarChart3 },
                            { label: "Bike Registry", icon: Bike },
                            { label: "Sex Offenders", icon: AlertTriangle },
                            { label: "Contact Us", icon: Phone },
                         ].map((action, i) => (
                             <a key={i} href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-md p-3 transition-colors group">
                                <action.icon className="w-5 h-5 text-slc-blue group-hover:text-white transition-colors" />
                                <span className="text-sm font-semibold">{action.label}</span>
                             </a>
                         ))}
                    </div>
                </div>
             </div>

             {/* Right Column: Featured Image */}
             <div className="relative hidden lg:block h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                    src="/assets/hero-vehicles.png" 
                    className="w-full h-full object-cover" 
                    alt="SLCPD Patrol Vehicles" 
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                    <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-slc-blue border-none">Featured Story</Badge>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Building Bridges in Liberty Park</h2>
                    <a href="#" className="text-white/90 hover:text-white underline decoration-slc-blue underline-offset-4 font-medium">Read full story &rarr;</a>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Services Section (More utilitarian list) */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-12">
                {/* Column 1 */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 text-slc-navy border-b border-slate-100 pb-2">
                        <FileText className="w-6 h-6 text-slc-blue" />
                        <h3 className="text-xl font-bold font-serif">Reports & Records</h3>
                    </div>
                    <ul className="space-y-3">
                        {["File Online Police Report", "Request Accident Report", "GRAMA Request", "Background Checks", "Expungements"].map(item => (
                            <li key={item}><a href="#" className="text-slate-600 hover:text-slc-blue hover:underline flex items-center gap-2"><ChevronRight className="w-3 h-3 text-slate-300" /> {item}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Column 2 */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 text-slc-navy border-b border-slate-100 pb-2">
                        <Users className="w-6 h-6 text-slc-blue" />
                        <h3 className="text-xl font-bold font-serif">Community Programs</h3>
                    </div>
                    <ul className="space-y-3">
                        {["Neighborhood Watch", "Coffee with a Cop", "Police Explorers", "Citizens Academy", "Safe Cam Registry"].map(item => (
                            <li key={item}><a href="#" className="text-slate-600 hover:text-slc-blue hover:underline flex items-center gap-2"><ChevronRight className="w-3 h-3 text-slate-300" /> {item}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 text-slc-navy border-b border-slate-100 pb-2">
                        <AlertTriangle className="w-6 h-6 text-slc-blue" />
                        <h3 className="text-xl font-bold font-serif">Safety & Resources</h3>
                    </div>
                    <ul className="space-y-3">
                        {["Crime Statistics Dashboard", "Sex Offender Registry", "Victim Advocate", "Domestic Violence Resources", "Homeless Outreach"].map(item => (
                            <li key={item}><a href="#" className="text-slate-600 hover:text-slc-blue hover:underline flex items-center gap-2"><ChevronRight className="w-3 h-3 text-slate-300" /> {item}</a></li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Pillars Section (Kept but integrated) */}
      <Pillars />

      {/* News Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-serif font-bold text-slc-navy">Department News</h2>
                <Button variant="outline">View All News</Button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
                {[
                    {
                        title: "SLCPD Investigates Traffic Incident in Downtown District",
                        date: "March 12, 2026",
                        cat: "Traffic Alert",
                        img: "/assets/news-traffic.png",
                        desc: "Officers responded to reports of a multi-vehicle collision near 400 South. Traffic is being diverted while investigation continues."
                    },
                    {
                        title: "Chief Brown Addresses Public Safety Concerns",
                        date: "March 10, 2026",
                        cat: "Press Release",
                        img: "/assets/news-press.png",
                        desc: "In a press briefing today, Chief Brown outlined new strategies for downtown patrol and community engagement efforts."
                    },
                    {
                        title: "Officer Recognition: Service Beyond the Call",
                        date: "March 08, 2026",
                        cat: "Community",
                        img: "/assets/news-award.png",
                        desc: "Sgt. Martinez was honored today for his exceptional handling of a crisis situation last month, demonstrating the department's core values."
                    }
                ].map((news, i) => (
                    <Card key={i} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                        <div className="h-48 bg-slate-200 w-full overflow-hidden">
                             <img 
                                src={news.img} 
                                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                                alt="News thumbnail" 
                             />
                        </div>
                        <CardContent className="p-6">
                            <div className="text-xs font-bold text-slc-blue uppercase mb-2">{news.cat} • {news.date}</div>
                            <h3 className="text-lg font-bold text-slc-navy mb-3 line-clamp-2 group-hover:text-slc-blue transition-colors">{news.title}</h3>
                            <p className="text-slate-600 text-sm line-clamp-3 mb-4">{news.desc}</p>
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

// Temporary icon import for the mock data
import { Phone } from "lucide-react";
