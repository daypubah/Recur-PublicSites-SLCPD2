import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slc-navy text-white pt-20 pb-10 border-t-4 border-slc-gold">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="SLCPD Badge" className="h-16 w-auto" />
              <div>
                <h3 className="text-xl font-bold tracking-wider">SLCPD</h3>
                <p className="text-xs text-white/60 uppercase tracking-widest">Salt Lake City Police</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Dedicated to serving and protecting the diverse communities of Salt Lake City with integrity and respect.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Twitter, href: "https://x.com/slcpd", label: "SLCPD on X (Twitter)" },
                { Icon: Facebook, href: "https://www.facebook.com/slcpd", label: "SLCPD on Facebook" },
                { Icon: Instagram, href: "https://www.instagram.com/slcpd", label: "SLCPD on Instagram" },
                { Icon: Youtube, href: "https://www.youtube.com/@SaltLakeCityPolice", label: "SLCPD on YouTube" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-slc-blue transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { label: "File a Report", href: "/services" },
                { label: "Request Records (GRAMA)", href: "/services" },
                { label: "Bike Registration", href: "/services" },
                { label: "Crime Statistics", href: "/crime-statistics" },
                { label: "Careers", href: "/careers" },
                { label: "Internal Affairs", href: "/internal-affairs" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Contact Us</h4>
            <ul className="space-y-6 text-sm text-white/80">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-slc-gold shrink-0 mt-1" />
                <span>
                  Public Safety Building<br />
                  475 South 300 East<br />
                  Salt Lake City, UT 84111
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-slc-gold shrink-0" />
                <div className="flex flex-col">
                  <span className="font-bold">Emergency: 911</span>
                  <span>Non-Emergency: 801-799-3000</span>
                  <span>Public Info: 801-799-NEWS (6397)</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-slc-gold shrink-0" />
                <a href="mailto:slcpdpr@slcgov.com" className="hover:text-white">slcpdpr@slcgov.com</a>
              </li>
            </ul>
          </div>

          {/* Emergency Badge */}
          <div className="bg-red-900/30 border border-red-500/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mb-4 animate-pulse">
                <Phone className="w-6 h-6 text-white" />
             </div>
             <h4 className="text-xl font-bold text-red-100 mb-2">In an Emergency</h4>
             <p className="text-red-200/80 text-sm mb-4">If you are in immediate danger or witnessing a crime in progress.</p>
             <span className="text-3xl font-black text-white">DIAL 911</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; 2026 Salt Lake City Police Department. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="https://www.slc.gov/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            <a href="https://www.slc.gov/disclaim/" target="_blank" rel="noopener noreferrer">Terms of Use</a>
            <a href="https://www.slc.gov/accessibility/" target="_blank" rel="noopener noreferrer">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
