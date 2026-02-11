import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Lock, Eye, EyeOff, Shield, CheckCircle2, ClipboardList,
  ChevronRight, ChevronLeft, Send, AlertCircle, Users,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

const NEIGHBORHOODS = [
  "Avenues",
  "Capitol Hill",
  "Central City / Downtown",
  "East Bench",
  "East Central",
  "Fairpark",
  "Foothill / Sunnyside",
  "Glendale",
  "Jordan Meadows",
  "Liberty Wells",
  "Marmalade",
  "Poplar Grove",
  "Rose Park",
  "Sugar House",
  "Westpointe",
  "Yalecrest",
  "Other / Outside SLC",
];

const EFFECTIVENESS_AREAS = [
  "Responding quickly to emergencies",
  "Investigating and solving crimes",
  "Customer service and professionalism",
  "Meeting community needs",
  "Youth education and outreach",
  "Traffic safety enforcement",
  "Keeping neighborhoods informed",
  "Using technology to improve service",
  "Listening to community concerns",
  "Holding offenders accountable",
  "Supporting victims of crime",
  "Addressing homelessness-related issues",
];

const CRIME_PROBLEMS = [
  "Property crime (theft, burglary, car break-ins)",
  "Violent crime (assault, robbery)",
  "Drug activity",
  "Gang-related activity",
  "Traffic safety (speeding, reckless driving)",
  "Domestic violence",
  "Vandalism and graffiti",
  "Public intoxication / substance abuse",
  "Homelessness-related safety concerns",
  "Fraud and financial crimes",
  "Noise complaints / quality of life",
  "Juvenile crime",
];

const PRIORITY_OPTIONS = [
  "Faster response times",
  "More visible police presence in neighborhoods",
  "Better community-police relationships",
  "Reducing violent crime",
  "Addressing property crime",
  "Traffic safety and enforcement",
  "Youth programs and prevention",
  "Mental health and crisis response",
  "Transparency and accountability",
  "Drug enforcement",
  "Neighborhood-specific policing strategies",
  "Better communication and public updates",
  "Officer training and professionalism",
  "Support for victims and vulnerable populations",
];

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
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-ext-survey-locked">
            Community Safety Survey
          </h1>
          <p className="text-slate-500 mb-8">
            Enter the access code to participate in this survey.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative grow">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter access code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 text-lg pr-12 ${error ? "border-red-400 ring-2 ring-red-100" : ""}`}
                data-testid="input-ext-survey-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-ext-survey-unlock">
              Access
            </Button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-3 font-medium" data-testid="text-ext-survey-password-error">Incorrect access code. Please try again.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function CheckboxGroup({
  options,
  selected,
  onChange,
  maxSelections,
  label,
}: {
  options: string[];
  selected: string[];
  onChange: (val: string[]) => void;
  maxSelections?: number;
  label?: string;
}) {
  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else if (!maxSelections || selected.length < maxSelections) {
      onChange([...selected, option]);
    }
  };

  return (
    <div>
      {label && maxSelections && (
        <p className="text-sm text-slate-500 mb-3">Select up to {maxSelections} — {selected.length}/{maxSelections} chosen</p>
      )}
      <div className="grid sm:grid-cols-2 gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option);
          const isDisabled = !isSelected && maxSelections !== undefined && selected.length >= maxSelections;
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggle(option)}
              disabled={isDisabled}
              className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                isSelected
                  ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                  : isDisabled
                  ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slc-blue/50 hover:bg-blue-50/30"
              }`}
              data-testid={`checkbox-ext-${option.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                  isSelected ? "bg-slc-blue border-slc-blue" : "border-slate-300"
                }`}>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                </div>
                {option}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ScaleInput({
  value,
  onChange,
  lowLabel,
  highLabel,
}: {
  value: string;
  onChange: (val: string) => void;
  lowLabel: string;
  highLabel: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400">{lowLabel}</span>
        <span className="text-xs text-slate-400">{highLabel}</span>
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(String(n))}
            className={`flex-1 py-3 rounded-lg border text-sm font-bold transition-all ${
              value === String(n)
                ? "bg-slc-blue text-white border-slc-blue shadow-md scale-110"
                : "bg-white text-slate-600 border-slate-200 hover:border-slc-blue/50 hover:bg-blue-50"
            }`}
            data-testid={`ext-scale-${n}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function SurveyForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [neighborhood, setNeighborhood] = useState("");
  const [safetyRating, setSafetyRating] = useState("");
  const [safetyImproved, setSafetyImproved] = useState("");
  const [responsivenessRating, setResponsivenessRating] = useState("");
  const [staffingAdequacy, setStaffingAdequacy] = useState("");
  const [effectivenessAreas, setEffectivenessAreas] = useState<string[]>([]);
  const [topCrimeProblems, setTopCrimeProblems] = useState<string[]>([]);
  const [topPriorities, setTopPriorities] = useState<string[]>([]);
  const [betterPrepared, setBetterPrepared] = useState("");
  const [additionalFeedback, setAdditionalFeedback] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      await apiRequest("POST", "/api/survey-external", data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const steps = [
    {
      title: "Your Neighborhood",
      subtitle: "Help us understand which part of Salt Lake City you're from",
      validate: () => neighborhood !== "",
    },
    {
      title: "Safety & Responsiveness",
      subtitle: "How safe do you feel and how responsive is SLCPD in your area?",
      validate: () => safetyRating !== "" && safetyImproved !== "" && responsivenessRating !== "" && staffingAdequacy !== "",
    },
    {
      title: "SLCPD Effectiveness",
      subtitle: "Where is SLCPD doing well? Select the areas where you feel the department is most effective.",
      validate: () => effectivenessAreas.length > 0,
    },
    {
      title: "Crime Concerns & Priorities",
      subtitle: "What are the biggest safety issues in your community?",
      validate: () => topCrimeProblems.length > 0 && topPriorities.length > 0,
    },
    {
      title: "Your Voice",
      subtitle: "What else should SLCPD know to better serve your community?",
      validate: () => betterPrepared.trim().length > 0,
    },
  ];

  const handleSubmit = () => {
    mutation.mutate({
      neighborhood,
      safetyRating,
      safetyImproved,
      responsivenessRating,
      staffingAdequacy,
      effectivenessAreas,
      topCrimeProblems,
      topPriorities,
      betterPrepared,
      additionalFeedback: additionalFeedback.trim() || null,
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col font-sans bg-white">
        <Navigation />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-lg text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-slc-navy mb-4" data-testid="text-ext-survey-submitted">
              Thank You for Your Feedback
            </h1>
            <p className="text-slate-600 leading-relaxed mb-8">
              Your response has been recorded. Community input is essential to shaping how SLCPD serves Salt Lake City. Together, we can build a safer, more connected community.
            </p>
            <div className="bg-slc-navy/5 rounded-xl p-6 text-left">
              <p className="text-sm text-slate-600 leading-relaxed">
                Survey results will be reviewed by SLCPD leadership as part of the department's strategic planning process. All responses are anonymous and will be reported in aggregate only.
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navigation />

      <section className="bg-slc-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-slc-blue rounded-full blur-3xl"></div>
          <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-12 md:py-16 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="w-8 h-8 text-slc-gold" />
            <ClipboardList className="w-8 h-8 text-slc-gold" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-white mb-3" data-testid="text-ext-survey-title">
            Community Safety Survey
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Help the Salt Lake City Police Department understand your priorities and how we can better serve your community.
          </p>
          <p className="text-white/40 text-sm mt-3">All responses are anonymous</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        <div className="flex items-center gap-1 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className={`w-full h-2 rounded-full transition-all ${
                i < step ? "bg-slc-blue" : i === step ? "bg-slc-gold" : "bg-slate-200"
              }`}></div>
              <span className={`text-[10px] mt-2 font-medium ${
                i <= step ? "text-slc-navy" : "text-slate-400"
              }`}>{s.title}</span>
            </div>
          ))}
        </div>

        <Card className="border-slate-200 shadow-lg">
          <CardContent className="p-8">
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slc-blue">Step {step + 1} of {steps.length}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-2">{steps[step].title}</h2>
            <p className="text-slate-500 mb-8">{steps[step].subtitle}</p>

            {step === 0 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">Which neighborhood do you live in or are most familiar with?</label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {NEIGHBORHOODS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNeighborhood(n)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                          neighborhood === n
                            ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-neighborhood-${n.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">How safe do you feel in your neighborhood?</label>
                  <ScaleInput
                    value={safetyRating}
                    onChange={setSafetyRating}
                    lowLabel="Very Unsafe"
                    highLabel="Very Safe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">Has your feeling of safety improved in the last 6 months?</label>
                  <div className="flex gap-3">
                    {["Yes, improved", "About the same", "No, gotten worse", "Not sure"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSafetyImproved(opt)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center ${
                          safetyImproved === opt
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-safety-${opt.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">How responsive is SLCPD to crime in your neighborhood?</label>
                  <ScaleInput
                    value={responsivenessRating}
                    onChange={setResponsivenessRating}
                    lowLabel="Not Responsive"
                    highLabel="Very Responsive"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">Do you feel SLCPD staffing is adequate to meet your community's needs?</label>
                  <div className="flex gap-3">
                    {["Yes, adequate", "Somewhat", "No, not enough", "Not sure"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setStaffingAdequacy(opt)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all text-center ${
                          staffingAdequacy === opt
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-staffing-${opt.substring(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">Where do you feel SLCPD is most effective? (Select up to 4)</label>
                  <CheckboxGroup
                    options={EFFECTIVENESS_AREAS}
                    selected={effectivenessAreas}
                    onChange={setEffectivenessAreas}
                    maxSelections={4}
                    label="effectiveness"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What are the top crime problems in your community? (Select up to 3)</label>
                  <CheckboxGroup
                    options={CRIME_PROBLEMS}
                    selected={topCrimeProblems}
                    onChange={setTopCrimeProblems}
                    maxSelections={3}
                    label="crime problems"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What should be SLCPD's top priorities going forward? (Select up to 5)</label>
                  <CheckboxGroup
                    options={PRIORITY_OPTIONS}
                    selected={topPriorities}
                    onChange={setTopPriorities}
                    maxSelections={5}
                    label="priorities"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What situations do you think SLCPD needs to be better prepared to handle?</label>
                  <Textarea
                    placeholder="For example: mental health crises, large public events, neighborhood-specific issues, youth-related concerns, etc."
                    value={betterPrepared}
                    onChange={(e) => setBetterPrepared(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-ext-better-prepared"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">Any additional feedback for the department? (Optional)</label>
                  <Textarea
                    placeholder="Share anything else you'd like SLCPD leadership to know — positive or constructive."
                    value={additionalFeedback}
                    onChange={(e) => setAdditionalFeedback(e.target.value)}
                    className="min-h-[100px] resize-none"
                    data-testid="input-ext-additional-feedback"
                  />
                </div>
              </div>
            )}

            {mutation.isError && (
              <div className="mt-6 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                There was an error submitting your response. Please try again.
              </div>
            )}

            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-200">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 0}
                className="gap-2"
                data-testid="button-ext-survey-prev"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!steps[step].validate()}
                  className="bg-slc-navy hover:bg-slc-navy/90 text-white gap-2"
                  data-testid="button-ext-survey-next"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!steps[step].validate() || mutation.isPending}
                  className="bg-slc-blue hover:bg-slc-blue/90 text-white gap-2"
                  data-testid="button-ext-survey-submit"
                >
                  <Send className="w-4 h-4" /> Submit Survey
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400 mt-6">
          This survey is part of SLCPD's commitment to community-driven policing. Your honest feedback helps us serve you better.
        </p>
      </div>

      <Footer />
    </div>
  );
}

export default function SurveyExternal() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  return <SurveyForm />;
}
