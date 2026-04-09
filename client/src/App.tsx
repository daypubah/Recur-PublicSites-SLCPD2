import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, Eye, EyeOff } from "lucide-react";
import slcpdLogo from "@assets/image_1770789953841.png";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Strategy from "@/pages/Strategy";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Community from "@/pages/Community";
import Transparency from "@/pages/Transparency";
import Contact from "@/pages/Contact";
import Careers from "@/pages/Careers";
import Newsroom from "@/pages/Newsroom";
import InternalAffairs from "@/pages/InternalAffairs";
import SurveyInternal from "@/pages/SurveyInternal";
import SurveyExternal from "@/pages/SurveyExternal";
import SurveyFlyer from "@/pages/SurveyFlyer";
import SurveyExport from "@/pages/SurveyExport";
import CrimeStatistics from "@/pages/CrimeStatistics";
import Dashboard from "@/pages/Dashboard";
import ShiftAnalysis from "@/pages/ShiftAnalysis";
import StrategyTeams from "@/pages/StrategyTeams";

const SITE_PASSWORD = "SLCPD2026";
const PUBLIC_ROUTES = ["/surveyExternal", "/surveyInternal", "/strategy", "/strategy-teams", "/survey-flyer", "/survey-export", "/dashboard", "/shift-analysis"];

function SitePasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === SITE_PASSWORD) {
      sessionStorage.setItem("slcpd_access", "granted");
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 font-sans" style={{ background: "linear-gradient(135deg, #005695 0%, #006aaa 40%, #009CD1 100%)" }}>
      <div className="max-w-md w-full text-center">
        <div className="flex items-center justify-center mb-6">
          <img src={slcpdLogo} alt="SLCPD Logo" className="w-32 h-32 object-contain" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-white mb-2" data-testid="text-site-locked">
          Salt Lake City Police Department
        </h1>
        <p className="text-white/50 text-sm mb-8">
          Enter the access code to view this site
        </p>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="relative grow">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter access code"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`h-12 text-lg pr-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 ${error ? "border-red-400 ring-2 ring-red-400/30" : ""}`}
              data-testid="input-site-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <Button type="submit" className="h-12 px-8 bg-slc-gold hover:bg-slc-gold/90 text-slc-navy font-bold" data-testid="button-site-unlock">
            <Lock className="w-4 h-4 mr-2" /> Enter
          </Button>
        </form>
        {error && (
          <p className="text-red-300 text-sm mt-3 font-medium" data-testid="text-site-password-error">Incorrect access code. Please try again.</p>
        )}
      </div>
    </div>
  );
}

function ProtectedRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/strategy" component={Strategy} />
      <Route path="/strategy-teams" component={StrategyTeams} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/community" component={Community} />
      <Route path="/transparency" component={Transparency} />
      <Route path="/contact" component={Contact} />
      <Route path="/careers" component={Careers} />
      <Route path="/news" component={Newsroom} />
      <Route path="/internal-affairs" component={InternalAffairs} />
      <Route path="/crime-statistics" component={CrimeStatistics} />
      <Route path="/surveyInternal" component={SurveyInternal} />
      <Route path="/surveyExternal" component={SurveyExternal} />
      <Route path="/survey-flyer" component={SurveyFlyer} />
      <Route path="/survey-export" component={SurveyExport} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/shift-analysis" component={ShiftAnalysis} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [unlocked, setUnlocked] = useState(() => {
    return sessionStorage.getItem("slcpd_access") === "granted";
  });
  const [location] = useLocation();

  const normalizedLocation = location.toLowerCase().replace(/\/+$/, "") || "/";
  const isPublicRoute = PUBLIC_ROUTES.some(r => r.toLowerCase() === normalizedLocation);

  const isSessionUnlocked = unlocked || sessionStorage.getItem("slcpd_access") === "granted";

  if (isPublicRoute) {
    return (
      <Switch>
        <Route path="/surveyInternal" component={SurveyInternal} />
        <Route path="/surveyExternal" component={SurveyExternal} />
        <Route path="/strategy" component={Strategy} />
        <Route path="/strategy-teams" component={StrategyTeams} />
        <Route path="/survey-flyer" component={SurveyFlyer} />
        <Route path="/survey-export" component={SurveyExport} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/shift-analysis" component={ShiftAnalysis} />
      </Switch>
    );
  }

  if (!isSessionUnlocked) {
    return <SitePasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  return <ProtectedRouter />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
