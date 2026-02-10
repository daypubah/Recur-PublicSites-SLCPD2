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
  ChevronRight, ChevronLeft, Send, AlertCircle,
} from "lucide-react";

const STRATEGY_PASSWORD = "SLCPD2026";

const DIVISIONS = [
  "Pioneer Division",
  "Liberty Division",
  "Central Division (Headquarters)",
  "Special Operations",
  "Investigations / Detective Bureau",
  "Training Division",
  "Professional Standards / Internal Affairs",
  "Administrative Services",
  "Community Intelligence / RTCC",
  "Other",
];

const TRAINING_OPTIONS = [
  "De-escalation & Crisis Intervention",
  "Use of Force / Legal Updates",
  "Leadership & Supervisory Skills",
  "Technology & Digital Systems",
  "Community-Oriented Policing",
  "Mental Health & Behavioral Response",
  "Traffic Safety & DUI Enforcement",
  "Investigative Techniques",
  "Firearms & Tactical Training",
  "Wellness & Resilience",
  "Cultural Competency & Implicit Bias",
  "Report Writing & Documentation",
];

const INVESTMENT_OPTIONS = [
  "Better equipment and technology",
  "Competitive pay and benefits",
  "Mental health and wellness programs",
  "Career development and promotion pathways",
  "Improved facilities and workspaces",
  "More staffing to reduce workload",
  "Training and professional development",
  "Flexible scheduling and work-life balance",
  "Recognition and appreciation programs",
  "Peer support and mentorship programs",
];

const PRIORITY_OPTIONS = [
  "Staffing levels and recruitment",
  "Officer safety and wellness",
  "Community trust and engagement",
  "Reducing violent crime",
  "Traffic safety",
  "Technology modernization",
  "Leadership development",
  "Transparency and accountability",
  "Specialty unit effectiveness",
  "Major event preparedness (Temple, Olympics)",
  "Behavioral health response capabilities",
  "Facilities and fleet improvements",
  "Data-driven decision making",
  "Interagency partnerships",
  "Professional standards and training",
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
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-survey-locked">
            Internal Employee Survey
          </h1>
          <p className="text-slate-500 mb-8">
            This survey is for SLCPD employees only. Enter the access code to continue.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative grow">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter access code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 text-lg pr-12 ${error ? "border-red-400 ring-2 ring-red-100" : ""}`}
                data-testid="input-survey-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-survey-unlock">
              Access
            </Button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-3 font-medium" data-testid="text-survey-password-error">Incorrect access code. Please try again.</p>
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
              data-testid={`checkbox-${option.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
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
            data-testid={`scale-${n}`}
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

  const [roleType, setRoleType] = useState("");
  const [division, setDivision] = useState("");
  const [yearsOfService, setYearsOfService] = useState("");
  const [moraleRating, setMoraleRating] = useState("");
  const [retention, setRetention] = useState("");
  const [improvement, setImprovement] = useState("");
  const [trainingNeeds, setTrainingNeeds] = useState<string[]>([]);
  const [specialtySquadRating, setSpecialtySquadRating] = useState("");
  const [investmentsInPeople, setInvestmentsInPeople] = useState<string[]>([]);
  const [topPriorities, setTopPriorities] = useState<string[]>([]);

  const mutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      await apiRequest("POST", "/api/survey", data);
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const steps = [
    {
      title: "About You",
      subtitle: "Tell us a bit about your role (all responses are anonymous)",
      validate: () => roleType !== "" && division !== "" && yearsOfService !== "",
    },
    {
      title: "Morale & Retention",
      subtitle: "Help us understand how you're feeling about the department",
      validate: () => moraleRating !== "" && retention.trim().length > 0,
    },
    {
      title: "Improvements & Training",
      subtitle: "What would make the biggest difference for you?",
      validate: () => improvement.trim().length > 0 && trainingNeeds.length > 0,
    },
    {
      title: "Specialty Squads & Investments",
      subtitle: "How well are our specialized units performing, and where should we invest?",
      validate: () => specialtySquadRating !== "" && investmentsInPeople.length > 0,
    },
    {
      title: "Top Priorities",
      subtitle: "Choose the 5 priorities that would have the greatest impact on your job satisfaction",
      validate: () => topPriorities.length === 5,
    },
  ];

  const handleSubmit = () => {
    mutation.mutate({
      roleType,
      division,
      yearsOfService,
      moraleRating,
      retention,
      improvement,
      trainingNeeds,
      specialtySquadRating,
      investmentsInPeople,
      topPriorities,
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
            <h1 className="text-3xl font-serif font-bold text-slc-navy mb-4" data-testid="text-survey-submitted">
              Thank You for Your Input
            </h1>
            <p className="text-slate-600 leading-relaxed mb-8">
              Your response has been recorded anonymously. Your feedback is critical to shaping the department's strategic priorities and improving the workplace for everyone.
            </p>
            <div className="bg-slc-navy/5 rounded-xl p-6 text-left">
              <p className="text-sm text-slate-600 leading-relaxed">
                Your responses will be reviewed by the Strategy Committee as part of the Adaptive Public Safety Strategy development process. Results will be shared in aggregate — no individual responses will be identifiable.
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
            <Shield className="w-8 h-8 text-slc-gold" />
            <ClipboardList className="w-8 h-8 text-slc-gold" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-white mb-3" data-testid="text-survey-title">
            SLCPD Internal Employee Survey
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Your voice matters. Help shape the department's strategic direction by sharing your honest perspective.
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
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What is your role type?</label>
                  <div className="flex gap-3">
                    {["Sworn Officer", "Civilian Employee"].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setRoleType(role)}
                        className={`flex-1 py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                          roleType === role
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-role-${role.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">Which division are you assigned to?</label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {DIVISIONS.map((div) => (
                      <button
                        key={div}
                        type="button"
                        onClick={() => setDivision(div)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                          division === div
                            ? "bg-slc-blue/10 border-slc-blue text-slc-navy font-medium"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-division-${div.substring(0, 15).replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {div}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">How many years have you been with the department?</label>
                  <div className="flex gap-3">
                    {["0–5 years", "6–10 years", "11–20 years", "21+ years"].map((yrs) => (
                      <button
                        key={yrs}
                        type="button"
                        onClick={() => setYearsOfService(yrs)}
                        className={`flex-1 py-3 px-3 rounded-lg border text-sm font-medium transition-all ${
                          yearsOfService === yrs
                            ? "bg-slc-blue text-white border-slc-blue"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slc-blue/50"
                        }`}
                        data-testid={`button-years-${yrs.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {yrs}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">How would you rate your current morale within the department?</label>
                  <ScaleInput
                    value={moraleRating}
                    onChange={setMoraleRating}
                    lowLabel="Very Low"
                    highLabel="Excellent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What would make you want to stay with SLCPD longer?</label>
                  <Textarea
                    placeholder="Be honest — what changes, support, or improvements would make the biggest difference for you personally?"
                    value={retention}
                    onChange={(e) => setRetention(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-retention"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What is the one thing you'd most like to see improved in the department?</label>
                  <Textarea
                    placeholder="This could be about operations, culture, equipment, leadership, communication — anything you think needs attention."
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    className="min-h-[120px] resize-none"
                    data-testid="input-improvement"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What are your top training needs? (Select up to 3)</label>
                  <CheckboxGroup
                    options={TRAINING_OPTIONS}
                    selected={trainingNeeds}
                    onChange={setTrainingNeeds}
                    maxSelections={3}
                    label="training"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-4">How effective do you feel our specialty squads are?</label>
                  <ScaleInput
                    value={specialtySquadRating}
                    onChange={setSpecialtySquadRating}
                    lowLabel="Not Effective"
                    highLabel="Highly Effective"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">What are the 3 most important investments the department could make to support our people?</label>
                  <CheckboxGroup
                    options={INVESTMENT_OPTIONS}
                    selected={investmentsInPeople}
                    onChange={setInvestmentsInPeople}
                    maxSelections={3}
                    label="investments"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slc-navy mb-3">
                    Choose the 5 priorities that would have the greatest impact on your job satisfaction and make you feel valued by the department.
                  </label>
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
                data-testid="button-survey-prev"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!steps[step].validate()}
                  className="bg-slc-navy hover:bg-slc-navy/90 text-white gap-2"
                  data-testid="button-survey-next"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!steps[step].validate() || mutation.isPending}
                  className="bg-slc-blue hover:bg-slc-blue/90 text-white gap-2"
                  data-testid="button-survey-submit"
                >
                  <Send className="w-4 h-4" /> Submit Survey
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400 mt-6">
          This survey is part of the SLCPD Adaptive Public Safety Strategy development process. Your honest feedback is valued.
        </p>
      </div>

      <Footer />
    </div>
  );
}

export default function SurveyInternal() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  return <SurveyForm />;
}
