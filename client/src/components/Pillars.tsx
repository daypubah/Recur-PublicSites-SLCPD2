import { Shield, Users, Lightbulb, Target, Heart, Scale } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Pillars() {
  const pillars = [
    {
      title: "Our People",
      icon: Users,
      description:
        "Our people are our greatest strength, and we prioritize their wellness, professional development, safety, and shared values to create a thriving and resilient organization.",
      color: "bg-blue-50 text-slc-navy border-blue-100",
    },
    {
      title: "Our Community",
      icon: Heart,
      description:
        "We strengthen our community by working together to foster ownership, enhance public safety, create a sense of belonging, and support those who need us most.",
      color: "bg-amber-50 text-amber-900 border-amber-100",
    },
    {
      title: "Our Future",
      icon: Lightbulb,
      description:
        "We shape our future by driving ongoing organizational improvement, embracing technology and innovation, and developing strong leaders for a safer Salt Lake City.",
      color: "bg-indigo-50 text-indigo-900 border-indigo-100",
    },
  ];

  const values = [
    "Service",
    "Empathy",
    "Respect",
    "Valor",
    "Excellence",
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
         <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-slc-blue blur-3xl"></div>
         <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-slc-navy blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 border-slc-blue text-slc-blue px-4 py-1 text-sm uppercase tracking-widest font-bold">
            Built on What Matters
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slc-navy mb-6">
            Serving with Integrity
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Protecting Utah's Capital City by serving with strength and purpose. 
            Working together to build a community where everyone is safe, supported, and accountable.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className={`h-full border-2 ${pillar.color} transition-transform hover:-translate-y-2 duration-300 shadow-sm hover:shadow-xl`}>
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                <div className="mb-6 p-4 rounded-full bg-white shadow-sm ring-4 ring-white/50">
                  <pillar.icon className="w-8 h-8 opacity-90" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-serif">{pillar.title}</h3>
                <p className="leading-relaxed opacity-90 font-medium">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Values Section */}
        <div className="bg-slc-navy text-white rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[url('/assets/slc-skyline.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slc-navy/90 to-slc-blue/90"></div>
            
            <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-8 backdrop-blur-sm">
                    <Shield className="w-8 h-8 text-yellow-400" />
                </div>
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-12 tracking-wide">Our Core Values</h3>
                
                <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                    {values.map((val) => (
                        <div key={val} className="flex flex-col items-center gap-3 group cursor-default">
                            <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1 transform scale-0 group-hover:scale-100 duration-300"></div>
                            <span className="text-xl md:text-2xl font-bold tracking-widest uppercase text-white/80 group-hover:text-white transition-colors">
                                {val}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
