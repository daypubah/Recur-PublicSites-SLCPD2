import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Lock,
  Shield,
  Users,
  Heart,
  Zap,
  Target,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Building,
  Eye,
  MessageSquare,
  Clock,
  ArrowRight,
  Layers,
  Radio,
  Truck,
  GraduationCap,
  Activity,
  FileCheck,
  HandshakeIcon,
  EyeOff,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === STRATEGY_PASSWORD) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Navigation />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-slc-navy rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-strategy-locked">
            Internal Strategy Document
          </h1>
          <p className="text-slate-500 mb-8">
            This page contains the SLCPD Adaptive Public Safety Strategy. Enter the access code to continue.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative grow">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter access code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 text-lg pr-12 ${error ? "border-red-400 ring-2 ring-red-100" : ""}`}
                data-testid="input-strategy-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                data-testid="button-toggle-password"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-strategy-unlock">
              Access
            </Button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-3 font-medium" data-testid="text-password-error">Incorrect access code. Please try again.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function PillarSection({
  pillarName,
  pillarTag,
  color,
  icon: Icon,
  operationalGoal,
  focusAreas,
  metrics,
}: {
  pillarName: string;
  pillarTag: string;
  color: string;
  icon: React.ElementType;
  operationalGoal: string;
  focusAreas: { title: string; icon: React.ElementType }[];
  metrics: string[];
}) {
  const colorMap: Record<string, { bg: string; text: string; badge: string; border: string; iconBg: string }> = {
    blue: { bg: "bg-blue-50", text: "text-blue-900", badge: "bg-slc-blue", border: "border-blue-200", iconBg: "bg-blue-100" },
    green: { bg: "bg-emerald-50", text: "text-emerald-900", badge: "bg-emerald-600", border: "border-emerald-200", iconBg: "bg-emerald-100" },
    purple: { bg: "bg-violet-50", text: "text-violet-900", badge: "bg-violet-600", border: "border-violet-200", iconBg: "bg-violet-100" },
  };
  const c = colorMap[color];

  return (
    <div className={`rounded-2xl ${c.bg} border ${c.border} p-8 md:p-12`}>
      <div className="flex items-center gap-4 mb-6">
        <div className={`w-14 h-14 ${c.iconBg} rounded-xl flex items-center justify-center`}>
          <Icon className={`w-7 h-7 ${c.badge === "bg-slc-blue" ? "text-slc-blue" : c.text}`} />
        </div>
        <div>
          <Badge className={`${c.badge} text-white border-none mb-1`}>{pillarTag}</Badge>
          <h3 className={`text-2xl font-serif font-bold ${c.text}`}>{pillarName}</h3>
        </div>
      </div>

      <p className="text-lg text-slate-700 mb-8 leading-relaxed border-l-4 border-current pl-4 italic" style={{ borderColor: c.badge === "bg-slc-blue" ? "#2282C9" : "" }}>
        {operationalGoal}
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {focusAreas.map((area, i) => (
          <div key={i} className="bg-white rounded-lg p-4 flex items-start gap-3 shadow-sm">
            <area.icon className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" />
            <span className="text-sm font-medium text-slate-700">{area.title}</span>
          </div>
        ))}
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Example Metrics</h4>
        <div className="flex flex-wrap gap-2">
          {metrics.map((m, i) => (
            <span key={i} className="text-xs bg-white border border-slate-200 rounded-full px-3 py-1 text-slate-600">{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StrategyContent() {
  const [activePhase, setActivePhase] = useState(0);

  const phases = [
    { label: "Phase 1", desc: "Strategy framework & initial priorities", status: "active" },
    { label: "Phase 2", desc: "Metrics, dashboards & governance", status: "upcoming" },
    { label: "Phase 3", desc: "Capability maturity & integration", status: "upcoming" },
    { label: "Phase 4", desc: "Public-facing transparency & reporting", status: "upcoming" },
    { label: "Phase 5", desc: "Ongoing adaptive review & renewal", status: "upcoming" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Navigation />

      <section className="bg-slc-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-slc-blue rounded-full blur-3xl"></div>
          <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10 text-center">
          <Badge className="bg-white/15 text-white border border-white/30 mb-6 text-xs tracking-widest uppercase backdrop-blur-md">
            Internal Working Document
          </Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-black text-white mb-6 max-w-4xl mx-auto leading-tight" data-testid="text-strategy-title">
            Adaptive Public Safety Strategy
          </h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed mb-8">
            A living strategy for the Salt Lake City Police Department. Designed to evolve through leadership review, committee input, and ongoing assessment.
          </p>
          <div className="flex items-center justify-center gap-6 text-white/50 text-sm">
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Phase 1 Draft</span>
            <span className="w-1 h-1 rounded-full bg-white/30"></span>
            <span className="flex items-center gap-2"><Eye className="w-4 h-4" /> Internal Use Only</span>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-5xl space-y-20">

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Purpose & Intent</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              SLCPD operates in a complex, rapidly changing environment. As Utah's Capital City police department, we must deliver day-to-day neighborhood safety while also managing large-scale events, demonstrations, major incidents, and heightened public scrutiny.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Traditional static multi-year plans are increasingly ineffective in this environment. This document establishes an <strong className="text-slc-navy">Adaptive Public Safety Strategy</strong> designed to:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Target, text: "Provide clear strategic direction without locking into outdated assumptions" },
                { icon: Users, text: "Align people, resources, and priorities around outcomes that matter" },
                { icon: TrendingUp, text: "Support frequent review, learning, and course correction" },
                { icon: Shield, text: "Maintain legitimacy and consent through professionalism and accountability" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                  <item.icon className="w-6 h-6 text-slc-blue shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Enduring Foundation</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-8">
                <div className="text-xs font-bold uppercase tracking-widest text-slc-blue mb-3">Mission</div>
                <p className="text-xl font-serif font-bold text-slc-navy leading-snug">
                  Protecting Utah's Capital City by serving with strength and purpose.
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-8">
                <div className="text-xs font-bold uppercase tracking-widest text-slc-blue mb-3">Vision</div>
                <p className="text-xl font-serif font-bold text-slc-navy leading-snug">
                  Working together to build a community where everyone is safe, supported, and accountable.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Users, title: "Our People", desc: "Supporting and empowering the workforce that delivers public safety.", color: "bg-blue-50 text-slc-blue" },
              { icon: Heart, title: "Our Community", desc: "Strengthening safety, trust, and collaboration.", color: "bg-emerald-50 text-emerald-600" },
              { icon: Zap, title: "Our Future", desc: "Ensuring readiness, resilience, and modernization.", color: "bg-violet-50 text-violet-600" },
            ].map((pillar, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 text-center shadow-sm">
                <div className={`w-14 h-14 ${pillar.color.split(" ")[0]} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <pillar.icon className={`w-7 h-7 ${pillar.color.split(" ")[1]}`} />
                </div>
                <h3 className="text-lg font-bold text-slc-navy mb-2">{pillar.title}</h3>
                <p className="text-sm text-slate-500">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Capital City Context</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
          </div>
          <div className="bg-slc-navy rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            <div className="relative z-10">
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                SLCPD's role as a Capital City police department creates unique responsibilities that extend beyond traditional municipal policing:
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Increased visibility and scrutiny",
                  "Frequent demonstrations and public order events",
                  "Large-scale civic, cultural, and sporting events",
                  "Coordination with local, state, federal, and private partners",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                    <CheckCircle2 className="w-5 h-5 text-blue-300 shrink-0" />
                    <span className="text-sm text-white/90">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white/10 border border-white/20 rounded-xl p-6">
                <p className="text-white/90 leading-relaxed text-center italic">
                  "Legitimacy, restraint, communication, and accountability are <strong className="text-white">operational requirements</strong> — not secondary considerations."
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Adaptive Strategy Model</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">Three interconnected planning horizons working simultaneously.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { horizon: "1-Year", title: "Action Plan", desc: "Operational priorities with defined ownership. Reviewed quarterly.", icon: Target, accent: "border-t-slc-blue" },
              { horizon: "3-Year", title: "Strategic Outlook", desc: "Medium-term capability development. Assumes current trends but allows adjustment. Reviewed annually.", icon: TrendingUp, accent: "border-t-emerald-500" },
              { horizon: "5-Year", title: "Vision", desc: "Outcome-based description of success. Not a task list. Reviewed every 2-3 years.", icon: Eye, accent: "border-t-violet-500" },
            ].map((h, i) => (
              <Card key={i} className={`shadow-sm border-t-4 ${h.accent}`}>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <h.icon className="w-6 h-6 text-slate-400" />
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{h.horizon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slc-navy mb-3">{h.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{h.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Five-Year Vision of Success</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">If this strategy is successful, the following conditions will exist.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Users, text: "A stable, resilient organization with sustainable staffing" },
              { icon: GraduationCap, text: "Strong leadership pipelines prepared for the future" },
              { icon: TrendingUp, text: "Reduced violent crime, traffic fatalities, and repeat victimization" },
              { icon: HandshakeIcon, text: "Community members report increased trust and confidence" },
              { icon: Shield, text: "Major events and critical incidents managed safely and professionally" },
              { icon: BarChart3, text: "Technology and data improve service delivery without increasing burden" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 bg-slc-blue/10 rounded-lg flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-slc-blue" />
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Year-One Action Plan</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">Phase 1 priorities organized by strategic pillar.</p>
          </div>

          <div className="space-y-8">
            <PillarSection
              pillarName="Our People"
              pillarTag="Pillar 1"
              color="blue"
              icon={Users}
              operationalGoal="Stabilize and strengthen the workforce through clear expectations, development, and support."
              focusAreas={[
                { title: "Performance management framework", icon: FileCheck },
                { title: "Professional standards modernization", icon: Shield },
                { title: "Recruiting and retention strategy", icon: Users },
                { title: "Leadership & supervisor development", icon: GraduationCap },
                { title: "Wellness and health initiatives", icon: Activity },
                { title: "Career pathways & People Development Team", icon: TrendingUp },
              ]}
              metrics={["Vacancy rate", "Attrition by years of service", "Training completion", "Performance review completion", "Employee engagement", "Injury & sick-leave trends"]}
            />

            <PillarSection
              pillarName="Our Community"
              pillarTag="Pillar 2"
              color="green"
              icon={Heart}
              operationalGoal="Improve safety outcomes while strengthening trust, accountability, and partnership."
              focusAreas={[
                { title: "Crime reduction & hot-spot strategies", icon: Target },
                { title: "Traffic safety & fatality reduction", icon: Truck },
                { title: "Community-oriented policing", icon: HandshakeIcon },
                { title: "Transparency, communication & data sharing", icon: BarChart3 },
                { title: "Community education and outreach", icon: MessageSquare },
                { title: "Support for victims & vulnerable populations", icon: Heart },
              ]}
              metrics={["Violent crime rates", "Repeat calls for service", "Traffic fatalities", "Clearance rates", "Community trust indicators", "Response-time reliability"]}
            />

            <PillarSection
              pillarName="Our Future"
              pillarTag="Pillar 3"
              color="purple"
              icon={Zap}
              operationalGoal="Increase readiness, resilience, and efficiency through modernization and preparedness."
              focusAreas={[
                { title: "Technology & modernization roadmap", icon: Layers },
                { title: "Real-Time Crime Center (RTCC) capability", icon: Radio },
                { title: "Public Order Unit (POU) readiness", icon: Shield },
                { title: "Planned & unplanned event preparedness", icon: Clock },
                { title: "Fleet, equipment & facilities modernization", icon: Truck },
                { title: "Data, analytics & performance dashboards", icon: BarChart3 },
              ]}
              metrics={["Event readiness benchmarks", "POU training currency", "After-action review completion", "Fleet availability", "Technology uptime & adoption"]}
            />
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Public Order Unit (POU)</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">A core operational capability for a Capital City police department.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Maintaining trained, equipped, and deployable POU resources",
                "Emphasizing constitutional policing & proportional response",
                "Integrating de-escalation into all POU operations",
                "Coordinating with intelligence, event planning & partners",
                "Conducting after-action reviews & continuous improvement",
                "Reinforcing legitimacy and the consent of the people",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-slc-blue shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slc-navy mb-4">Multi-Phase Roadmap</h2>
            <div className="h-1 w-16 bg-slc-blue rounded-full mx-auto"></div>
          </div>
          <div className="space-y-4">
            {phases.map((phase, i) => (
              <button
                key={i}
                onClick={() => setActivePhase(i)}
                className={`w-full text-left rounded-xl border p-6 transition-all ${
                  activePhase === i
                    ? "bg-slc-navy text-white border-slc-navy shadow-lg"
                    : "bg-white border-slate-200 hover:border-slc-blue/30"
                }`}
                data-testid={`button-phase-${i}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                      activePhase === i ? "bg-slc-blue text-white" : i === 0 ? "bg-slc-blue/10 text-slc-blue" : "bg-slate-100 text-slate-400"
                    }`}>
                      {i + 1}
                    </div>
                    <div>
                      <div className={`text-sm font-bold uppercase tracking-wider ${activePhase === i ? "text-blue-300" : "text-slate-400"}`}>{phase.label}</div>
                      <div className={`text-lg font-semibold ${activePhase === i ? "text-white" : "text-slc-navy"}`}>{phase.desc}</div>
                    </div>
                  </div>
                  {i === 0 && (
                    <Badge className={`${activePhase === i ? "bg-blue-400/30 text-white border-blue-400/50" : "bg-slc-blue/10 text-slc-blue border-slc-blue/20"}`}>
                      Current
                    </Badge>
                  )}
                  <ChevronRight className={`w-5 h-5 transition-transform ${activePhase === i ? "rotate-90 text-white" : "text-slate-300"}`} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="bg-slate-100 rounded-2xl p-8 md:p-12 text-center">
            <MessageSquare className="w-10 h-10 text-slc-blue mx-auto mb-4" />
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-4">Living Strategy Commitment</h2>
            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto mb-6">
              This Adaptive Public Safety Strategy is designed to evolve. Its effectiveness depends on disciplined review, honest assessment, leadership engagement, and alignment with community expectations.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 max-w-lg mx-auto">
              {[
                "Regular review and refinement",
                "Transparent communication",
                "Adjusting tactics as conditions change",
                "Evidence and data-driven decisions",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-slc-blue shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-8 md:p-12 text-center">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-4">Intended Use</div>
            <p className="text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto mb-6">
              This document is a <strong>working draft (Version 0.9)</strong>. It is expected that leadership and the strategy committee will:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Validate what is accurate",
                "Invalidate what is not",
                "Identify gaps",
                "Adjust priorities",
              ].map((item, i) => (
                <span key={i} className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-2 text-sm font-medium text-amber-800">
                  <ArrowRight className="w-3 h-3" />
                  {item}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-500 mt-6 italic">
              That process is a feature of the strategy — not a failure.
            </p>
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}

export default function Strategy() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  return <StrategyContent />;
}
