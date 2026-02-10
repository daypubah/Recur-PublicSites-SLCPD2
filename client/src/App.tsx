import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/strategy" component={Strategy} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/community" component={Community} />
      <Route path="/transparency" component={Transparency} />
      <Route path="/contact" component={Contact} />
      <Route path="/careers" component={Careers} />
      <Route path="/news" component={Newsroom} />
      <Route path="/internal-affairs" component={InternalAffairs} />
      <Route path="/surveyInternal" component={SurveyInternal} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
