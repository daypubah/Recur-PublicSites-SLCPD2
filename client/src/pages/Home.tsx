import { Navigation } from "@/components/Navigation";
import { Pillars } from "@/components/Pillars";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, FileText, Bike, Users, BarChart3, ChevronRight, Search, Bell, AlertTriangle, MessageSquare, Heart, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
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
                            { label: "Request Records", icon: FileText },
                            { label: "Join Our Team", icon: Users },
                            { label: "Bike Registry", icon: Bike },
                            { label: "Open Data", icon: BarChart3 },
                            { label: "Special Needs Reg", icon: Heart },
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

      {/* Services Detail Section */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slc-navy mb-4">Community Services</h2>
                <p className="text-lg text-slate-600">Access essential resources, report incidents, and stay informed with our online tools.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <CardHeader>
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-slc-blue transition-colors">
                            <FileText className="w-6 h-6 text-slc-blue group-hover:text-white transition-colors" />
                        </div>
                        <CardTitle className="text-xl font-bold text-slc-navy">Online Police Report</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            Using this online reporting system allows you to immediately submit a report for free, access the online Special Needs Registry, and register your bike for free.
                        </p>
                        <div className="p-3 bg-slate-50 rounded-md border border-slate-100 text-sm">
                            <p className="font-semibold text-slc-navy mb-1">Also available:</p>
                            <p className="text-slate-600">Request a COPY of police records via our GRAMA page.</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full bg-white border border-slc-blue text-slc-blue hover:bg-slc-blue hover:text-white">File Report Now</Button>
                    </CardFooter>
                </Card>

                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <CardHeader>
                        <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-500 transition-colors">
                            <Bike className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors" />
                        </div>
                        <CardTitle className="text-xl font-bold text-slc-navy">Free Bike Registration</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 leading-relaxed">
                            Use this free online registration system to enter details about your bike, bike trailer, or stroller so we can identify your items and then find you.
                        </p>
                    </CardContent>
                    <CardFooter className="mt-auto">
                         <Button className="w-full bg-white border border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white">Register Bike</Button>
                    </CardFooter>
                </Card>

                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <CardHeader>
                        <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                            <BarChart3 className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
                        </div>
                        <CardTitle className="text-xl font-bold text-slc-navy">Open Data</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 leading-relaxed">
                            Visit the Open Data page to find resources available to search crime statistics, use-of-force trends, and calls for service data.
                        </p>
                    </CardContent>
                    <CardFooter className="mt-auto">
                        <Button className="w-full bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white">Explore Data</Button>
                    </CardFooter>
                </Card>

                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <CardHeader>
                        <div className="w-12 h-12 bg-rose-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-rose-500 transition-colors">
                            <Heart className="w-6 h-6 text-rose-500 group-hover:text-white transition-colors" />
                        </div>
                        <CardTitle className="text-xl font-bold text-slc-navy">Special Needs Registry</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 leading-relaxed">
                            If you are a caregiver for someone who may wander due to autism or another disability, please consider adding them to the Special Needs Registry.
                        </p>
                    </CardContent>
                    <CardFooter className="mt-auto">
                        <Button className="w-full bg-white border border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white">Register Now</Button>
                    </CardFooter>
                </Card>

                <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow group md:col-span-2 bg-slc-navy text-white overflow-hidden relative">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <CardTitle className="text-xl font-bold">Join Our Team</CardTitle>
                                <CardDescription className="text-white/60">Careers at SLCPD</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-white/80 leading-relaxed mb-6 max-w-xl">
                            The Salt Lake City Police Department offers exciting and rewarding careers for both sworn and civilian personnel including: police officer, crime lab technician, data analysts, evidence technicians and office technicians.
                        </p>
                        <Button className="bg-slc-blue hover:bg-slc-blue/90 text-white border-none">Find Out More</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Community Feedback Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
         <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row gap-12">
                    <div className="md:w-1/2">
                        <div className="flex items-center gap-3 mb-6">
                            <MessageSquare className="w-8 h-8 text-slc-blue" />
                            <h2 className="text-3xl font-serif font-bold text-slc-navy">Send Us Your Feedback</h2>
                        </div>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Please let us know if you believe a department member provided exceptional service, made a mistake, or violated policy.
                        </p>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Should you request to be contacted, we will be in touch between 3-5 days. Community feedback is important to the Police Department and is appreciated.
                        </p>
                    </div>
                    <div className="md:w-1/2 flex flex-col gap-4">
                        <div className="p-6 bg-green-50 rounded-xl border border-green-100 hover:border-green-300 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold text-green-900 text-lg">Compliment</h3>
                                <Heart className="w-5 h-5 text-green-600 group-hover:scale-110 transition-transform" />
                            </div>
                            <p className="text-green-800/80 text-sm mb-4">Share a positive experience you had with a department employee.</p>
                            <span className="text-sm font-bold text-green-700 underline decoration-green-300 underline-offset-4">File Compliment &rarr;</span>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold text-slate-900 text-lg">Complaint</h3>
                                <ShieldAlert className="w-5 h-5 text-slate-600 group-hover:scale-110 transition-transform" />
                            </div>
                            <p className="text-slate-600 text-sm mb-4">Register a complaint if actions did not match expectations.</p>
                            <span className="text-sm font-bold text-slate-700 underline decoration-slate-300 underline-offset-4">File Complaint &rarr;</span>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* Pillars Section */}
      <Pillars />

      {/* News Grid */}
      <section className="py-20 bg-white">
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
