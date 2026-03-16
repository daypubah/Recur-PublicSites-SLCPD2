import { Link } from "wouter";
import { useState } from "react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  { label: "Services", href: "/services" },
  { label: "Community", href: "/community" },
  { label: "Transparency", href: "/transparency" },
];

const aboutItems = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Newsroom", href: "/news" },
  { label: "Internal Affairs", href: "/internal-affairs" },
  { label: "Contact", href: "/contact" },
  { label: "Shift Analysis", href: "/shift-analysis" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState(languages[0]);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="w-full">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-slc-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-bold">Skip to main content</a>
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-t-4 border-t-slc-gold" aria-label="Main navigation">
        <div className="container mx-auto px-4 h-24 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 group">
            <img src="/logo.png" alt="SLCPD Badge" className="h-20 w-auto drop-shadow-md group-hover:scale-105 transition-transform duration-200" />
            <div className="flex flex-col justify-center">
              <span className="text-xs font-bold tracking-[0.2em] text-slc-gold uppercase mb-0.5">Salt Lake City</span>
              <h1 className="text-2xl font-serif font-black text-slc-navy leading-none tracking-tight">
                POLICE DEPARTMENT
              </h1>
            </div>
          </Link>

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

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="px-4 py-2 text-sm font-bold text-slc-navy hover:text-slc-blue transition-colors uppercase tracking-wide rounded-md hover:bg-slate-50 flex items-center gap-1">
                  About
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {aboutItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href} className="w-full cursor-pointer font-medium">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/careers"
              className="ml-2 px-5 py-2 text-sm font-bold uppercase tracking-wide rounded-md bg-slc-gold text-slc-navy hover:bg-amber-400 transition-colors"
              data-testid="link-join"
            >
              Join SLCPD
            </Link>

            <div className="h-6 w-px bg-slate-200 mx-2" />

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

          <button
            className="xl:hidden p-2 text-slc-navy"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isOpen && (
          <div className="xl:hidden absolute top-24 left-0 w-full bg-background border-b shadow-xl py-4 flex flex-col gap-2 px-4 animate-in slide-in-from-top-5 z-50">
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

            <button
              className="py-3 px-4 hover:bg-muted/50 rounded-lg text-lg font-medium text-foreground text-left flex items-center justify-between"
              onClick={() => setAboutOpen(!aboutOpen)}
              aria-expanded={aboutOpen}
              aria-label="About menu"
            >
              About
              <ChevronDown className={`h-4 w-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
            </button>
            {aboutOpen && (
              <div className="pl-4 flex flex-col gap-1">
                {aboutItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="py-2 px-4 hover:bg-muted/50 rounded-lg text-base text-muted-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/careers"
              className="py-3 px-4 rounded-lg text-lg font-bold text-slc-navy bg-slc-gold hover:bg-amber-400 text-center"
              onClick={() => setIsOpen(false)}
            >
              Join SLCPD
            </Link>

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
