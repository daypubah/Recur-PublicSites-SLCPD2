import { Link } from "wouter";
import { useState } from "react";
import { Menu, X, Globe, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "es", label: "Español" },
];

const navItems = [
  { label: "Home", href: "/" },
  { label: "Community", href: "/community" },
  { label: "Transparency", href: "/transparency" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState(languages[0]);

  return (
    <div className="w-full">
      {/* Official Gov Banner */}
      <div className="bg-slate-100 border-b border-slate-200 text-xs py-2">
        <div className="container mx-auto px-4 flex items-center gap-2 text-slate-600">
          <img src="/favicon.png" className="w-4 h-4 opacity-50 grayscale" alt="" />
          <span className="font-semibold">An official website of the Salt Lake City Government</span>
        </div>
      </div>

      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-24 flex items-center justify-between">
          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-4 group">
            <img src="/logo.png" alt="SLCPD Badge" className="h-16 w-auto drop-shadow-sm group-hover:scale-105 transition-transform duration-200" />
            <div className="flex flex-col justify-center">
              <span className="text-xs font-bold tracking-[0.2em] text-slc-navy/60 uppercase mb-0.5">Salt Lake City</span>
              <h1 className="text-2xl font-serif font-black text-slc-navy leading-none tracking-tight">
                POLICE DEPARTMENT
              </h1>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-bold text-slc-navy hover:text-slc-blue transition-colors uppercase tracking-wide rounded-md hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}

            <div className="h-6 w-px bg-slate-200 mx-2" />

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-slc-navy hover:text-slc-blue">
                    <Search className="w-5 h-5" />
                </Button>
                
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 text-slc-navy hover:text-slc-blue font-semibold">
                    <Globe className="h-4 w-4" />
                    <span>{lang.code.toUpperCase()}</span>
                    <ChevronDown className="h-3 w-3" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {languages.map((l) => (
                    <DropdownMenuItem key={l.code} onClick={() => setLang(l)}>
                        {l.label}
                    </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2 text-slc-navy"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="xl:hidden absolute top-24 left-0 w-full bg-background border-b shadow-xl py-4 flex flex-col gap-2 px-4 animate-in slide-in-from-top-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 px-4 hover:bg-muted/50 rounded-lg text-lg font-medium text-foreground"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="h-px bg-border my-2" />
            <div className="px-4 py-2 flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Language</span>
              <div className="flex gap-2">
                  {languages.map(l => (
                      <button key={l.code} onClick={() => setLang(l)} className={`text-xs px-2 py-1 rounded ${lang.code === l.code ? 'bg-slc-blue text-white' : 'bg-muted'}`}>
                          {l.code.toUpperCase()}
                      </button>
                  ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
