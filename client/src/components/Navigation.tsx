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
  { label: "About Us", href: "/about" },
  { label: "Community", href: "/community" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState(languages[0]);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo Area */}
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="SLCPD Badge" className="h-12 w-auto" />
          <div className="hidden md:block">
            <h1 className="text-xl font-serif font-bold text-slc-navy leading-none tracking-tight">
              SALT LAKE CITY
            </h1>
            <p className="text-sm font-sans font-semibold text-slc-blue tracking-wider uppercase">
              Police Department
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-slc-blue transition-colors uppercase tracking-wide"
            >
              {item.label}
            </Link>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-slc-blue">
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

          <Button className="bg-slc-blue hover:bg-slc-blue/90 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all">
            Join Our Team
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-slc-navy"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-background border-b shadow-xl py-4 flex flex-col gap-2 px-4 animate-in slide-in-from-top-5">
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
          <Button className="w-full bg-slc-blue text-white mt-4">
            Join Our Team
          </Button>
        </div>
      )}
    </nav>
  );
}
