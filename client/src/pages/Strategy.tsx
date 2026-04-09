import { useState, useRef, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { StrategyNote } from "@shared/schema";
import { format } from "date-fns";
import {
  Lock, Shield, Users, Heart, Zap, Target, TrendingUp, BarChart3,
  CheckCircle2, ChevronDown, Eye, MessageSquare, Clock, ArrowRight,
  Layers, Radio, Truck, GraduationCap, Activity, FileCheck,
  HandshakeIcon, EyeOff, Download, Send, User, StickyNote,
  ChevronUp, ExternalLink, Landmark, Medal, AlertTriangle as AlertTriangleIcon,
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

function SectionNotes({ sectionId, sectionLabel }: { sectionId: string; sectionLabel: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();

  const { data: notes = [] } = useQuery<StrategyNote[]>({
    queryKey: ["/api/strategy-notes", `sectionId=${sectionId}`],
    queryFn: async () => {
      const res = await fetch(`/api/strategy-notes?sectionId=${sectionId}`);
      return res.json();
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: { sectionId: string; authorName: string; content: string }) => {
      await apiRequest("POST", "/api/strategy-notes", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/strategy-notes", `sectionId=${sectionId}`] });
      setContent("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;
    mutation.mutate({ sectionId, authorName: authorName.trim(), content: content.trim() });
  };

  return (
    <div className="mt-6 border-t border-slate-200 pt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slc-blue transition-colors"
        data-testid={`button-notes-toggle-${sectionId}`}
      >
        <StickyNote className="w-4 h-4" />
        <span>Feedback ({notes.length})</span>
        {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4">
          {notes.length > 0 && (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
              {notes.map((note) => (
                <div key={note.id} className={`rounded-lg p-4 ${note.implemented ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-100"}`} data-testid={`note-${note.id}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {note.implemented ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <User className="w-3.5 h-3.5 text-amber-600" />}
                    <span className={`text-sm font-semibold ${note.implemented ? "text-emerald-900" : "text-amber-900"}`}>{note.authorName}</span>
                    <span className={`text-xs ${note.implemented ? "text-emerald-600" : "text-amber-600"}`}>{format(new Date(note.createdAt), "MMM d, yyyy 'at' h:mm a")}</span>
                    {note.implemented && (
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Implemented</span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${note.implemented ? "text-emerald-800" : "text-amber-800"}`}>{note.content}</p>
                  {note.implemented && note.implementationNote && (
                    <div className="mt-2 pt-2 border-t border-emerald-200">
                      <p className="text-xs font-semibold text-emerald-700 mb-0.5">What we did:</p>
                      <p className="text-sm text-emerald-700 leading-relaxed">{note.implementationNote}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <div className="flex gap-3 mb-3">
              <Input
                placeholder="Your name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="h-9 text-sm max-w-[200px]"
                data-testid={`input-note-author-${sectionId}`}
              />
            </div>
            <div className="flex gap-2">
              <Textarea
                placeholder={`Add a note about ${sectionLabel}...`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="text-sm min-h-[60px] resize-none"
                data-testid={`input-note-content-${sectionId}`}
              />
              <Button
                type="submit"
                size="sm"
                className="bg-slc-blue hover:bg-slc-blue/90 text-white self-end shrink-0"
                disabled={mutation.isPending || !authorName.trim() || !content.trim()}
                data-testid={`button-note-submit-${sectionId}`}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

interface MultiSelectTally { label: string; count: number; percent: number; }
interface RatingDistribution { value: number; count: number; }
interface RatingSummary { avg: number; n: number; scale: string; distribution: RatingDistribution[]; }
interface SurveyData {
  internal: {
    totalResponses: number;
    roles: Record<string, number>;
    tenure: Record<string, number>;
    ratings: Record<string, RatingSummary> & { diversifiedResponse?: Record<string, number> };
    priorities: MultiSelectTally[];
    investments: MultiSelectTally[];
    trainingNeeds: MultiSelectTally[];
    openEndedCounts: { question: string; responseCount: number }[];
  };
  external: {
    totalResponses: number;
    respondentTypes: Record<string, number>;
    community: { totalResponses: number; safetyRating: RatingSummary; safetyImproved: Record<string, number>; responsiveness: RatingSummary; staffingAdequacy: Record<string, number>; effectivenessAreas: MultiSelectTally[]; crimeProblems: MultiSelectTally[]; priorities: MultiSelectTally[]; };
    business: { totalResponses: number; safetyRating: RatingSummary; visibilityRating: RatingSummary; crimeTypes: MultiSelectTally[]; priorities: MultiSelectTally[]; };
    criminalJustice: { totalResponses: number; partnershipEffectiveness: RatingSummary; communicationEffectiveness: RatingSummary; reportQuality: RatingSummary; multiAgencyCoordination: RatingSummary; communicationGaps: MultiSelectTally[]; };
    government: { totalResponses: number; coordinationEffectiveness: RatingSummary; communication: RatingSummary; dataSharingQuality: RatingSummary; multiDeptCoordination: RatingSummary; coordinationGaps: MultiSelectTally[]; strategicPriorities: MultiSelectTally[]; };
    nonprofit: { totalResponses: number; collaborativeEfforts: RatingSummary; communication: RatingSummary; responsiveness: RatingSummary; coordination: RatingSummary; empathyRespect: RatingSummary; supportAreas: MultiSelectTally[]; priorities: MultiSelectTally[]; };
  };
  included: string[];
  excluded: string[];
}

function HBarChart({ items, maxItems = 10, color = "bg-slc-blue" }: { items: MultiSelectTally[]; maxItems?: number; color?: string }) {
  const display = items.slice(0, maxItems);
  const maxPercent = display.length > 0 ? Math.max(...display.map(i => i.percent)) : 100;
  return (
    <div className="space-y-2">
      {display.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-[45%] text-right text-xs text-slate-600 leading-tight" data-testid={`text-bar-label-${i}`}>{item.label}</div>
          <div className="flex-1 flex items-center gap-2">
            <div className="flex-1 bg-slate-100 rounded-full h-5 overflow-hidden">
              <div className={`${color} h-full rounded-full transition-all`} style={{ width: `${(item.percent / maxPercent) * 100}%` }} />
            </div>
            <span className="text-xs font-semibold text-slate-700 w-10 text-right" data-testid={`text-bar-value-${i}`}>{item.percent}%</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function RatingCard({ label, rating, icon }: { label: string; rating: RatingSummary; icon?: React.ReactNode }) {
  const colorClass = rating.avg >= 7 ? "text-green-600" : rating.avg >= 5 ? "text-amber-600" : "text-red-600";
  const bgClass = rating.avg >= 7 ? "bg-green-50 border-green-200" : rating.avg >= 5 ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200";
  return (
    <div className={`rounded-lg border p-4 ${bgClass}`} data-testid={`card-rating-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</span>
      </div>
      <div className={`text-2xl font-bold ${colorClass}`}>{rating.avg.toFixed(1)}<span className="text-sm font-normal text-slate-400">/{rating.scale.split('-')[1]}</span></div>
      <div className="text-xs text-slate-400">{rating.n} responses</div>
    </div>
  );
}

function CategoricalBreakdown({ data, label }: { data: Record<string, number>; label: string }) {
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
  return (
    <div>
      <div className="text-xs font-semibold text-slate-500 uppercase mb-2">{label}</div>
      <div className="space-y-1.5">
        {entries.map(([key, val], i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <span className="text-slate-600">{key}</span>
            <span className="font-medium text-slate-800">{val} <span className="text-slate-400">({Math.round(val / total * 100)}%)</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface CommentGroupData {
  question: string;
  shortLabel: string;
  source: "internal" | "external";
  respondentType?: string;
  responses: string[];
}

interface ThemeData {
  theme: string;
  count: number;
  examples: string[];
}

interface ThemeSummaryData {
  shortLabel: string;
  themes: ThemeData[];
  totalResponses: number;
}

function SurveyCommentsSection() {
  const { data: comments, isLoading, isError } = useQuery<CommentGroupData[]>({
    queryKey: ["/api/survey-results/comments"],
  });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [themeData, setThemeData] = useState<Record<number, ThemeSummaryData>>({});
  const [loadingThemes, setLoadingThemes] = useState<Record<number, boolean>>({});
  const [filterSource, setFilterSource] = useState<"all" | "internal" | "external">("all");
  const [searchText, setSearchText] = useState("");

  const generateThemes = async (index: number) => {
    setLoadingThemes((prev) => ({ ...prev, [index]: true }));
    try {
      const res = await fetch("/api/survey-results/themes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionIndex: index }),
      });
      if (!res.ok) throw new Error("Theme generation failed");
      const data = await res.json();
      if (data.themes && Array.isArray(data.themes)) {
        setThemeData((prev) => ({ ...prev, [index]: data }));
      } else {
        console.error("Invalid theme data:", data);
      }
    } catch (err) {
      console.error("Failed to generate themes:", err);
    }
    setLoadingThemes((prev) => ({ ...prev, [index]: false }));
  };

  if (isLoading) {
    return (
      <section id="survey-comments" className="scroll-mt-24">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <div className="animate-pulse text-slate-400">Loading survey comments...</div>
        </div>
      </section>
    );
  }

  if (isError || !comments) {
    return (
      <section id="survey-comments" className="scroll-mt-24">
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
          <p className="text-red-600 font-medium">Failed to load survey comments.</p>
          <p className="text-sm text-red-400 mt-1">Survey data files may be missing or corrupted.</p>
        </div>
      </section>
    );
  }

  const filteredComments = comments.filter((c) => {
    if (filterSource !== "all" && c.source !== filterSource) return false;
    return true;
  });

  const selectedGroup = selectedIndex !== null ? comments[selectedIndex] : null;
  const selectedThemes = selectedIndex !== null ? themeData[selectedIndex] : null;

  const filteredResponses = selectedGroup
    ? searchText.trim()
      ? selectedGroup.responses.filter((r) => r.toLowerCase().includes(searchText.toLowerCase()))
      : selectedGroup.responses
    : [];

  return (
    <section id="survey-comments" className="scroll-mt-24">
      <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
        18. Survey Comments & Themes
      </h2>
      <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
        Open-ended survey responses from {comments.reduce((sum, c) => sum + c.responses.length, 0)} individual comments across {comments.length} questions. Use the AI theme analysis to surface patterns, or browse individual responses anonymously.
      </p>

      {selectedGroup && selectedIndex !== null ? (
        <div>
          <button
            onClick={() => { setSelectedIndex(null); setSearchText(""); }}
            className="flex items-center gap-2 text-sm text-slc-blue hover:text-slc-navy font-medium mb-6 transition-colors"
            data-testid="button-back-to-questions"
          >
            <ChevronDown className="w-4 h-4 rotate-90" /> Back to all questions
          </button>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={selectedGroup.source === "internal" ? "bg-blue-100 text-blue-800 border-0" : "bg-emerald-100 text-emerald-800 border-0"}>
                  {selectedGroup.source === "internal" ? "Internal" : "External"}
                </Badge>
                {selectedGroup.respondentType && (
                  <Badge className="bg-slate-100 text-slate-700 border-0">{selectedGroup.respondentType}</Badge>
                )}
                <span className="text-sm text-slate-400 ml-auto">{selectedGroup.responses.length} responses</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-slc-navy" data-testid="text-selected-question">{selectedGroup.shortLabel}</h3>
              <p className="text-sm text-slate-500 mt-1 italic">{selectedGroup.question}</p>
            </div>

            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">AI Theme Analysis</h4>
                <Button
                  size="sm"
                  onClick={() => generateThemes(selectedIndex)}
                  disabled={loadingThemes[selectedIndex]}
                  className="bg-slc-blue hover:bg-slc-blue/90 text-white"
                  data-testid="button-generate-themes"
                >
                  {loadingThemes[selectedIndex] ? (
                    <span className="flex items-center gap-2"><Layers className="w-4 h-4 animate-spin" /> Analyzing...</span>
                  ) : selectedThemes ? (
                    <span className="flex items-center gap-2"><Layers className="w-4 h-4" /> Regenerate Themes</span>
                  ) : (
                    <span className="flex items-center gap-2"><Layers className="w-4 h-4" /> Generate Theme Analysis</span>
                  )}
                </Button>
              </div>

              {selectedThemes ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedThemes.themes.map((t, i) => (
                    <div key={i} className="bg-white rounded-lg border border-slate-200 p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-semibold text-slate-800 text-sm" data-testid={`text-theme-${i}`}>{t.theme}</h5>
                        <span className="text-xs bg-slc-blue/10 text-slc-blue font-bold px-2 py-0.5 rounded-full">~{t.count} responses</span>
                      </div>
                      <div className="space-y-1.5">
                        {t.examples.map((ex, j) => (
                          <p key={j} className="text-xs text-slate-500 italic leading-relaxed">&ldquo;{ex}&rdquo;</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : !loadingThemes[selectedIndex] ? (
                <p className="text-sm text-slate-400 text-center py-4">Click "Generate Theme Analysis" to identify recurring themes using AI.</p>
              ) : (
                <div className="text-center py-6">
                  <div className="animate-pulse text-slate-400 text-sm">Analyzing {selectedGroup.responses.length} responses for patterns...</div>
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Individual Responses</h4>
                <div className="relative">
                  <Input
                    placeholder="Search responses..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="h-8 text-xs w-56 pl-8"
                    data-testid="input-search-comments"
                  />
                  <MessageSquare className="w-3 h-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                {filteredResponses.length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-4">No responses match your search.</p>
                ) : (
                  filteredResponses.map((response, i) => (
                    <div key={i} className="bg-slate-50 rounded-lg p-3 border border-slate-100 text-sm text-slate-700 leading-relaxed" data-testid={`text-response-${i}`}>
                      {response}
                    </div>
                  ))
                )}
              </div>
              {searchText && (
                <p className="text-xs text-slate-400 mt-3 text-center">
                  Showing {filteredResponses.length} of {selectedGroup.responses.length} responses
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs text-slate-400 font-medium self-center mr-1">Source:</span>
            {(["all", "internal", "external"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilterSource(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filterSource === s ? "bg-slc-navy text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
                data-testid={`button-filter-source-${s}`}
              >
                {s === "all" ? "All Questions" : s === "internal" ? "Internal (Employee)" : "External (Community)"}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {filteredComments.map((group, i) => {
              const actualIndex = comments.indexOf(group);
              return (
                <button
                  key={actualIndex}
                  onClick={() => { setSelectedIndex(actualIndex); setSearchText(""); }}
                  className="bg-white border border-slate-200 rounded-xl p-4 text-left hover:border-slc-blue hover:shadow-md transition-all group"
                  data-testid={`button-question-${actualIndex}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={group.source === "internal" ? "bg-blue-100 text-blue-800 border-0 text-[10px]" : "bg-emerald-100 text-emerald-800 border-0 text-[10px]"}>
                      {group.source === "internal" ? "Internal" : "External"}
                    </Badge>
                    {group.respondentType && (
                      <Badge className="bg-slate-100 text-slate-600 border-0 text-[10px]">{group.respondentType}</Badge>
                    )}
                    <span className="text-xs text-slate-400 ml-auto font-medium">{group.responses.length}</span>
                  </div>
                  <h4 className="font-semibold text-slate-800 text-sm group-hover:text-slc-navy transition-colors">{group.shortLabel}</h4>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

function SurveyResultsSection() {
  const { data: survey, isLoading, isError } = useQuery<SurveyData>({
    queryKey: ["/api/survey-results/summary"],
  });
  const [showDocumentation, setShowDocumentation] = useState(false);
  const [activeExternalTab, setActiveExternalTab] = useState<"community" | "business" | "criminal-justice" | "government" | "nonprofit">("community");

  if (isLoading) {
    return (
      <section id="survey-results" className="scroll-mt-24">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <div className="animate-pulse text-slate-400">Loading survey results...</div>
        </div>
      </section>
    );
  }

  if (isError || !survey) {
    return (
      <section id="survey-results" className="scroll-mt-24">
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
          <p className="text-red-600 font-medium">Failed to load survey results.</p>
          <p className="text-sm text-red-400 mt-1">Survey data files may be missing or corrupted.</p>
        </div>
      </section>
    );
  }

  const { internal, external } = survey;

  return (
    <section id="survey-results" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-slc-gold rounded-lg flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-slc-navy" />
        </div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue" data-testid="text-survey-results-title">17. Survey Results & Analysis</h2>
          <p className="text-sm text-slate-500">{internal.totalResponses} internal + {external.totalResponses} external responses (April 2026)</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-gradient-to-r from-slc-navy to-[#174A5D] rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-4">Internal Employee Survey — {internal.totalResponses} Responses</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {Object.entries(internal.roles).map(([role, count]) => (
              <div key={role} className="bg-white/10 rounded-lg p-3">
                <div className="text-xl font-bold">{count}</div>
                <div className="text-xs text-white/70">{role}</div>
              </div>
            ))}
            {Object.entries(internal.tenure).sort((a, b) => {
              const order = ["0-5 years", "6-10 years", "11-20 years", "21+ years"];
              return order.indexOf(a[0]) - order.indexOf(b[0]);
            }).map(([t, count]) => (
              <div key={t} className="bg-white/10 rounded-lg p-3">
                <div className="text-xl font-bold">{count}</div>
                <div className="text-xs text-white/70">{t}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-serif font-bold text-slc-navy mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" /> Pillar: Our People — Employee Ratings
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <RatingCard label="Morale" rating={internal.ratings.morale} icon={<Heart className="w-4 h-4 text-red-400" />} />
            <RatingCard label="Leadership" rating={internal.ratings.leadershipEffectiveness} icon={<Shield className="w-4 h-4 text-blue-400" />} />
            <RatingCard label="Policy Support" rating={internal.ratings.policySupport} icon={<FileCheck className="w-4 h-4 text-green-400" />} />
            <RatingCard label="Tools & Tech" rating={internal.ratings.toolsAdequacy} icon={<Zap className="w-4 h-4 text-amber-400" />} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <RatingCard label="System Coordination" rating={internal.ratings.systemCoordination} icon={<HandshakeIcon className="w-4 h-4 text-indigo-400" />} />
            <RatingCard label="Reverse Coordination" rating={internal.ratings.reverseCoordination} icon={<Radio className="w-4 h-4 text-orange-400" />} />
          </div>
          <div className="rounded-lg border bg-slate-50 border-slate-200 p-4 mt-3">
            <CategoricalBreakdown data={(internal.ratings as any).diversifiedResponse || {}} label="Diversified Response Teams Effectiveness" />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-serif font-bold text-slc-navy mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" /> Top Priorities for Job Satisfaction
          </h3>
          <p className="text-sm text-slate-500 mb-4">Employees selected up to 5 priorities — percentage shows share of all {internal.totalResponses} respondents</p>
          <HBarChart items={internal.priorities} maxItems={14} color="bg-slc-navy" />
        </div>

        <div>
          <h3 className="text-lg font-serif font-bold text-slc-navy mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5" /> Top Investments in People
          </h3>
          <p className="text-sm text-slate-500 mb-4">Employees selected their top 3 investments the department could make</p>
          <HBarChart items={internal.investments} maxItems={10} color="bg-slc-blue" />
        </div>

        <div>
          <h3 className="text-lg font-serif font-bold text-slc-navy mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" /> Pillar: Our Future — Training Needs
          </h3>
          <p className="text-sm text-slate-500 mb-4">Self-reported training priorities</p>
          <HBarChart items={internal.trainingNeeds} maxItems={15} color="bg-[#174A5D]" />
        </div>

        <div className="border-t-2 border-slc-gold pt-8">
          <div className="bg-gradient-to-r from-slc-blue to-slc-navy rounded-xl p-6 text-white mb-6">
            <h3 className="text-lg font-bold mb-4">External Community Survey — {external.totalResponses} Responses</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
              {Object.entries(external.respondentTypes).map(([type, count]) => {
                const shortLabel = type.includes("Community") ? "Community" : type.includes("Business") ? "Business" : type.includes("Criminal") ? "Criminal Justice" : type.includes("Government") ? "Government" : "Nonprofit";
                return (
                  <div key={type} className="bg-white/10 rounded-lg p-3">
                    <div className="text-xl font-bold">{count}</div>
                    <div className="text-xs text-white/70">{shortLabel}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {([
              ["community", "Community", external.community.totalResponses],
              ["business", "Business", external.business.totalResponses],
              ["criminal-justice", "Criminal Justice", external.criminalJustice.totalResponses],
              ["government", "Government", external.government.totalResponses],
              ["nonprofit", "Nonprofit", external.nonprofit.totalResponses],
            ] as const).map(([key, label, count]) => (
              <button
                key={key}
                onClick={() => setActiveExternalTab(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeExternalTab === key
                    ? "bg-slc-navy text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
                data-testid={`button-tab-${key}`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          {activeExternalTab === "community" && (
            <div className="space-y-6">
              <h4 className="text-lg font-serif font-bold text-slc-navy flex items-center gap-2">
                <Users className="w-5 h-5" /> Community Residents ({external.community.totalResponses} responses)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <RatingCard label="Safety" rating={external.community.safetyRating} icon={<Shield className="w-4 h-4 text-blue-400" />} />
                <RatingCard label="Responsiveness" rating={external.community.responsiveness} icon={<Zap className="w-4 h-4 text-amber-400" />} />
                <div className="rounded-lg border bg-slate-50 border-slate-200 p-4 col-span-2">
                  <CategoricalBreakdown data={external.community.safetyImproved} label="Has safety improved in 6 months?" />
                </div>
              </div>
              <div className="rounded-lg border bg-slate-50 border-slate-200 p-4">
                <CategoricalBreakdown data={external.community.staffingAdequacy} label="Is SLCPD staffing adequate?" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Top Crime Problems</h5>
                <HBarChart items={external.community.crimeProblems} color="bg-red-500" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Where SLCPD Is Most Effective</h5>
                <HBarChart items={external.community.effectivenessAreas} color="bg-green-500" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Community Priorities for SLCPD</h5>
                <HBarChart items={external.community.priorities} maxItems={14} color="bg-slc-blue" />
              </div>
            </div>
          )}

          {activeExternalTab === "business" && (
            <div className="space-y-6">
              <h4 className="text-lg font-serif font-bold text-slc-navy flex items-center gap-2">
                <Landmark className="w-5 h-5" /> Business Community ({external.business.totalResponses} responses)
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <RatingCard label="Safety at Business" rating={external.business.safetyRating} icon={<Shield className="w-4 h-4 text-blue-400" />} />
                <RatingCard label="Police Visibility" rating={external.business.visibilityRating} icon={<Eye className="w-4 h-4 text-amber-400" />} />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Crime Types Affecting Businesses</h5>
                <HBarChart items={external.business.crimeTypes} color="bg-red-500" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Business Community Priorities</h5>
                <HBarChart items={external.business.priorities} maxItems={14} color="bg-slc-blue" />
              </div>
            </div>
          )}

          {activeExternalTab === "criminal-justice" && (
            <div className="space-y-6">
              <h4 className="text-lg font-serif font-bold text-slc-navy flex items-center gap-2">
                <HandshakeIcon className="w-5 h-5" /> Criminal Justice Partners ({external.criminalJustice.totalResponses} responses)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <RatingCard label="Partnership" rating={external.criminalJustice.partnershipEffectiveness} icon={<HandshakeIcon className="w-4 h-4 text-blue-400" />} />
                <RatingCard label="Communication" rating={external.criminalJustice.communicationEffectiveness} icon={<MessageSquare className="w-4 h-4 text-green-400" />} />
                <RatingCard label="Report Quality" rating={external.criminalJustice.reportQuality} icon={<FileCheck className="w-4 h-4 text-amber-400" />} />
                <RatingCard label="Multi-Agency" rating={external.criminalJustice.multiAgencyCoordination} icon={<Layers className="w-4 h-4 text-indigo-400" />} />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Communication Gaps</h5>
                <HBarChart items={external.criminalJustice.communicationGaps} color="bg-amber-500" />
              </div>
            </div>
          )}

          {activeExternalTab === "government" && (
            <div className="space-y-6">
              <h4 className="text-lg font-serif font-bold text-slc-navy flex items-center gap-2">
                <Landmark className="w-5 h-5" /> Government Partners ({external.government.totalResponses} responses)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <RatingCard label="Coordination" rating={external.government.coordinationEffectiveness} icon={<Layers className="w-4 h-4 text-blue-400" />} />
                <RatingCard label="Communication" rating={external.government.communication} icon={<MessageSquare className="w-4 h-4 text-green-400" />} />
                <RatingCard label="Data Sharing" rating={external.government.dataSharingQuality} icon={<BarChart3 className="w-4 h-4 text-amber-400" />} />
                <RatingCard label="Multi-Dept" rating={external.government.multiDeptCoordination} icon={<HandshakeIcon className="w-4 h-4 text-indigo-400" />} />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Coordination Gaps</h5>
                <HBarChart items={external.government.coordinationGaps} color="bg-amber-500" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Strategic Priorities (Next 3-5 Years)</h5>
                <HBarChart items={external.government.strategicPriorities} color="bg-slc-navy" />
              </div>
            </div>
          )}

          {activeExternalTab === "nonprofit" && (
            <div className="space-y-6">
              <h4 className="text-lg font-serif font-bold text-slc-navy flex items-center gap-2">
                <Heart className="w-5 h-5" /> Nonprofit/Advocacy Organizations ({external.nonprofit.totalResponses} responses)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <RatingCard label="Collaboration" rating={external.nonprofit.collaborativeEfforts} icon={<HandshakeIcon className="w-4 h-4 text-blue-400" />} />
                <RatingCard label="Communication" rating={external.nonprofit.communication} icon={<MessageSquare className="w-4 h-4 text-green-400" />} />
                <RatingCard label="Responsiveness" rating={external.nonprofit.responsiveness} icon={<Zap className="w-4 h-4 text-amber-400" />} />
                <RatingCard label="Coordination" rating={external.nonprofit.coordination} icon={<Layers className="w-4 h-4 text-indigo-400" />} />
                <RatingCard label="Empathy & Respect" rating={external.nonprofit.empathyRespect} icon={<Heart className="w-4 h-4 text-red-400" />} />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Where SLCPD Could Better Support Communities</h5>
                <HBarChart items={external.nonprofit.supportAreas} color="bg-slc-blue" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slc-navy mb-3">Top Priorities for Police-Community Relations</h5>
                <HBarChart items={external.nonprofit.priorities} color="bg-slc-navy" />
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 pt-6">
          <button
            onClick={() => setShowDocumentation(!showDocumentation)}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slc-navy transition-colors"
            data-testid="button-toggle-documentation"
          >
            {showDocumentation ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            Data Documentation — What's Included & Excluded
          </button>
          {showDocumentation && (
            <div className="mt-4 grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-bold text-green-700 mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Included in Analysis
                </h4>
                <ul className="space-y-1.5">
                  {survey.included.map((item, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                      <span className="text-green-500 mt-0.5">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-500 mb-3 flex items-center gap-1.5">
                  <AlertTriangleIcon className="w-4 h-4" /> Excluded from Analysis
                </h4>
                <ul className="space-y-1.5">
                  {survey.excluded.map((item, i) => (
                    <li key={i} className="text-xs text-slate-500 flex items-start gap-1.5">
                      <span className="text-slate-400 mt-0.5">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <SectionNotes sectionId="survey-results" sectionLabel="Survey Results" />
    </section>
  );
}

function StrategyContent() {
  const contentRef = useRef<HTMLDivElement>(null);

  const tocItems = [
    { id: "purpose", label: "Purpose & Intent" },
    { id: "foundation", label: "Enduring Foundation" },
    { id: "context", label: "Capital City Context" },
    { id: "model", label: "Adaptive Strategy Model" },
    { id: "vision", label: "Five-Year Vision" },
    { id: "people", label: "Year 1: Our People" },
    { id: "community", label: "Year 1: Our Community" },
    { id: "future", label: "Year 1: Our Future" },
    { id: "pou", label: "Public Order Unit" },
    { id: "juvenile-dv", label: "Juvenile Intervention & Domestic Violence" },
    { id: "comparison", label: "How We Compare" },
    { id: "gaps", label: "Strategic Gaps & Major Events" },
    { id: "roadmap", label: "Multi-Phase Roadmap" },
    { id: "next-steps", label: "Suggested Next Steps" },
    { id: "staffing-ecosystem", label: "Workforce Staffing Ecosystem" },
    { id: "city-plan", label: "City Public Safety Plan Alignment" },
    { id: "survey-results", label: "Survey Results & Analysis" },
    { id: "survey-comments", label: "Survey Comments & Themes" },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDownloadPdf = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "letter" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 60;
    const contentWidth = pageWidth - margin * 2;
    let y = 60;

    const addPageIfNeeded = (needed: number) => {
      if (y + needed > doc.internal.pageSize.getHeight() - 60) {
        doc.addPage();
        y = 60;
      }
    };

    const addHeading = (text: string, size: number) => {
      addPageIfNeeded(size + 20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(size);
      doc.setTextColor(19, 27, 77);
      doc.text(text, margin, y);
      y += size + 8;
    };

    const addBody = (text: string) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10.5);
      doc.setTextColor(60, 60, 60);
      const lines = doc.splitTextToSize(text, contentWidth);
      addPageIfNeeded(lines.length * 14);
      doc.text(lines, margin, y);
      y += lines.length * 14 + 8;
    };

    const addBullet = (text: string) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10.5);
      doc.setTextColor(60, 60, 60);
      const lines = doc.splitTextToSize(text, contentWidth - 15);
      addPageIfNeeded(lines.length * 14);
      doc.text("•", margin, y);
      doc.text(lines, margin + 15, y);
      y += lines.length * 14 + 4;
    };

    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(19, 27, 77);
    doc.text("Salt Lake City Police Department", margin, y);
    y += 32;
    doc.setFontSize(18);
    doc.setTextColor(34, 130, 201);
    doc.text("Adaptive Public Safety Strategy", margin, y);
    y += 24;
    doc.setFontSize(10);
    doc.setTextColor(120, 120, 120);
    doc.text("Internal Working Draft — Phase 1", margin, y);
    y += 40;

    doc.setDrawColor(34, 130, 201);
    doc.setLineWidth(2);
    doc.line(margin, y, pageWidth - margin, y);
    y += 30;

    addHeading("1. Purpose and Intent", 14);
    addBody("The Salt Lake City Police Department operates in a complex, rapidly changing environment. As Utah's Capital City police department, SLCPD must deliver day-to-day neighborhood safety while also managing large-scale events, demonstrations, major incidents, and heightened public scrutiny.");
    addBody("This document establishes an Adaptive Public Safety Strategy designed to:");
    addBullet("Provide clear strategic direction without locking into outdated assumptions");
    addBullet("Align people, resources, and priorities around outcomes that matter");
    addBullet("Support frequent review, learning, and course correction");
    addBullet("Maintain legitimacy and consent through professionalism and accountability");
    addBullet("Build institutional resilience to withstand leadership transitions and external pressures");
    addBullet("Establish measurable benchmarks that connect daily work to strategic outcomes");
    addBullet("Foster a culture of continuous improvement driven by data and employee input");

    addHeading("2. Enduring Foundation", 14);
    addBody("Mission: Protecting Utah's Capital City by serving with strength and purpose.");
    addBody("Vision: Working together to build a community where everyone is safe, supported, and accountable.");
    addBody("Strategic Pillars:");
    addBullet("Our People — Supporting and empowering the workforce that delivers public safety");
    addBullet("Our Community — Strengthening safety, trust, and collaboration");
    addBullet("Our Future — Ensuring readiness, resilience, and modernization");

    addHeading("3. Capital City Context", 14);
    addBody("SLCPD's role as a Capital City police department creates unique responsibilities: increased visibility and scrutiny, frequent demonstrations and public order events, large-scale civic and sporting events, and coordination with local, state, federal, and private partners.");
    addBody("Legitimacy, restraint, communication, and accountability are operational requirements — not secondary considerations.");

    addHeading("4. Adaptive Strategy Model", 14);
    addBullet("1-Year Action Plan: Operational priorities with defined ownership, reviewed quarterly");
    addBullet("3-Year Strategic Outlook: Medium-term capability development, reviewed annually");
    addBullet("5-Year Vision: Outcome-based description of success, reviewed every 2-3 years");

    addHeading("5. Five-Year Vision of Success", 14);
    addBullet("A stable, resilient organization with sustainable staffing");
    addBullet("Strong leadership pipelines prepared for the future");
    addBullet("Reduced violent crime, traffic fatalities, and repeat victimization");
    addBullet("Community members report increased trust and confidence");
    addBullet("Major events and critical incidents managed safely and professionally");
    addBullet("Technology and data improve service delivery without increasing burden");

    addHeading("6. Year-One Action Plan — Our People", 14);
    addBody("Operational Goal: Stabilize and strengthen the workforce through clear expectations, development, and support.");
    addBullet("Performance management framework");
    addBullet("Professional standards modernization");
    addBullet("Recruiting and retention strategy");
    addBullet("Leadership and supervisor development");
    addBullet("Wellness and health initiatives");
    addBullet("Career pathways and People Development Team");

    addHeading("7. Year-One Action Plan — Our Community", 14);
    addBody("Operational Goal: Improve safety outcomes while strengthening trust, accountability, and partnership.");
    addBullet("Crime reduction and hot-spot strategies");
    addBullet("Traffic safety and fatality reduction");
    addBullet("Community-oriented policing");
    addBullet("Transparency, communication, and data sharing");
    addBullet("Community education and outreach");
    addBullet("Support for victims and vulnerable populations");

    addHeading("8. Year-One Action Plan — Our Future", 14);
    addBody("Operational Goal: Increase readiness, resilience, and efficiency through modernization and preparedness.");
    addBullet("Technology and modernization roadmap");
    addBullet("Real-Time Crime Center (RTCC) capability");
    addBullet("Public Order Unit (POU) readiness");
    addBullet("Planned and unplanned event preparedness");
    addBullet("Fleet, equipment, and facilities modernization");
    addBullet("Data, analytics, and performance dashboards");

    addHeading("9. Public Order Unit (POU)", 14);
    addBody("The Public Order Unit is a core operational capability for a Capital City police department.");
    addBullet("Maintaining trained, equipped, and deployable POU resources");
    addBullet("Emphasizing constitutional policing and proportional response");
    addBullet("Integrating de-escalation into all POU operations");
    addBullet("Coordinating with intelligence, event planning, and partners");
    addBullet("Conducting after-action reviews and continuous improvement");

    addHeading("10. Juvenile Intervention & Domestic Violence Prevention", 14);
    addBody("Juvenile crime and domestic violence are deeply interconnected issues that demand a strategic, prevention-first approach. Youth exposed to domestic violence are significantly more likely to engage in delinquent behavior, join gangs, use drugs, and ultimately enter the criminal justice system.");
    addBody("The Juvenile-to-Prison Pipeline:");
    addBullet("Exposure to domestic violence and family instability leads to disengagement from school, gang association, substance use, and escalating criminal behavior");
    addBullet("Without intervention, at-risk youth follow a predictable trajectory toward incarceration");
    y += 4;
    addBody("Strategic Focus Areas:");
    addBullet("Gang Prevention & Intervention — Multi-pronged anti-gang strategy combining enforcement with prevention, gang intervention specialists, and exit pathways");
    addBullet("Youth Employment & Economic Opportunity — Job training, internships, and employment programs for at-risk youth ages 14–21 with local businesses and nonprofits");
    addBullet("Domestic Violence Response & Prevention — Strengthen DV response with focus on children in the home; expand partnerships with victim advocacy, shelters, and child protective services");
    addBullet("Substance Abuse & Drug Prevention — Prevention education, diversion programs, and referral pathways to treatment; target drug networks that exploit minors");
    addBullet("School Resource & Engagement Programs — Redefine SRO role to emphasize mentorship and early intervention; partner with SLCSD on truancy and restorative justice");
    addBullet("Mental Health & Trauma-Informed Response — Train officers in trauma-informed policing for juvenile contacts; expand co-responder models for juvenile crisis intervention");
    addBullet("Diversion & Restorative Justice Programs — Formal diversion for first-time juvenile offenders; restorative justice circles; measure success by recidivism, not arrests");
    addBullet("Community & Faith-Based Partnerships — Leverage faith-based and nonprofit community for wraparound services; establish formal referral networks");
    y += 4;
    addBody("Recommended High-Priority Actions:");
    addBullet("Create a Juvenile Intervention Unit — Dedicated team of officers, social workers, and community liaisons for juvenile crime prevention and at-risk youth outreach");
    addBullet("Implement a DV-to-Juvenile Welfare Protocol — Every DV response includes standardized assessment of children with automatic referral to youth services");
    addBullet("Launch a Youth Diversion Program — Pre-arrest and post-arrest diversion pathways prioritizing rehabilitation over incarceration");
    addBullet("Expand Youth Employment Partnerships — MOUs with local businesses and city departments for paid employment and apprenticeship opportunities");
    addBullet("Establish Anti-Gang Mentorship Program — Recruit and train mentors including former gang members and officers for structured mentorship");
    y += 4;
    addBody("Key Metrics: Juvenile recidivism rates, diversion program completion, DV repeat call reduction, youth employment placement, school re-engagement rates, gang exit program participation.");

    addHeading("11. How SLCPD Compares", 14);
    addBody("Comparison with Denver PD, Boise PD, Austin PD, Phoenix PD, and Utah DOC strategic plans shows SLCPD's unique strengths in adaptive strategy, Capital City focus, and major event preparedness.");
    addBullet("Denver PD: Strong on violence reduction (PNI model) and community trust patrols; gaps in wellness and measurable targets");
    addBullet("Boise PD: Strong on facilities planning, behavioral health, and de-escalation (ICAT); gaps in transparency");
    addBullet("SLCPD stands alone in adaptive strategy model, major event preparedness, and multi-phase implementation");

    addHeading("12. Strategic Gaps & Major Events", 14);
    addBody("Salt Lake Temple Open House:");
    addBullet("Millions of visitors expected; traffic management, crowd control, extended overtime");
    addBullet("Coordination with Church security, UTA, UHP; protest management");
    addBody("2034 Winter Olympics:");
    addBullet("Largest security operation in SLCPD history — global attention and threat profile");
    addBullet("Multi-year planning starting now; interagency coordination with FBI, Secret Service, DHS");
    addBullet("Venue security, transportation corridors, dignitary protection, counter-terrorism");
    addBody("Additional Identified Gaps:");
    addBullet("Facilities & infrastructure planning (no dedicated plan)");
    addBullet("Response time benchmarks (no specific targets set)");
    addBullet("Behavioral health co-responder model expansion");
    addBullet("Place-based violence reduction (Denver PNI model)");
    addBullet("Budget & resource forecasting for major events");

    addHeading("13. Multi-Phase Roadmap", 14);
    addBullet("Phase 1: Strategy framework and initial priorities (Current)");
    addBullet("Phase 2: Metrics, dashboards, and governance refinement");
    addBullet("Phase 3: Capability maturity and operational integration");
    addBullet("Phase 4: Public-facing transparency and reporting");
    addBullet("Phase 5: Ongoing adaptive review and renewal");

    addHeading("14. Workforce Staffing Ecosystem", 14);
    addBody("Effective workforce management requires viewing staffing as an interconnected ecosystem. Drawing from federal research by the COPS Office (Wilson & Grammich, 2025), SLCPD is adopting a systems approach that considers strategy, workforce context, and operational environment as interdependent components.");
    addBody("Workload-Based Staffing: SLCPD will adopt a workload-based approach that systematically analyzes staffing needs based on actual demand, service style, and agency characteristics — grounding resource allocation in evidence rather than perception.");
    addBullet("Civilianization & Alternative Delivery — Civilian specialists for 311, non-emergency reports, traffic investigations, and mental health response");
    addBullet("Succession Planning — Intentional leadership development with career path optimization");
    addBullet("Cohort Distribution Management — Monitoring experience balance across the workforce");
    addBullet("Retention as Strategy — Investing in culture, leadership, career development, and wellness");
    y += 4;
    addBody("Six-Step Workforce Planning Model:");
    addBullet("1. Determine efficient allocation level through workload analysis");
    addBullet("2. Establish workforce goals (skills, diversity, cohort balance)");
    addBullet("3. Assess existing circumstances vs. optimal workforce");
    addBullet("4. Formulate strategy balancing staffing, efficiency, and alternatives");
    addBullet("5. Implement strategy with operational awareness");
    addBullet("6. Monitor and assess performance through continuous review");
    y += 4;
    addBody("Reference: Wilson, J.M. & Grammich, C.A. (2025). Adopting a Systems Approach to Police Staffing. COPS Office, U.S. Department of Justice.");

    addHeading("16. Alignment with the City Public Safety Plan", 14);
    addBody("In January 2025, Salt Lake City published its Public Safety Plan — a comprehensive strategy addressing the intersection of public safety, homelessness, and criminal justice. SLCPD plays a central role, particularly within the Sequential Intercept Model (SIM) framework.");
    addBody("SLCPD operates at two primary SIM intercepts: Community Prevention (outreach, diversion, and early intervention) and Law Enforcement (targeted enforcement, public order, and crisis response).");
    y += 4;
    addBody("Active Operational Initiatives:");
    addBullet("Community Impact Division (CID) — Increases proactive policing and community outreach downtown with focus on crime reduction, livability, and trust-building");
    addBullet("Violent Criminal Apprehension Team (VCAT) — 20-officer unit targeting gang activity, fentanyl, and firearms; partners with DEA and U.S. Attorney's Office");
    addBullet("Community Connections Team (CCT) — Detectives paired with behavioral health clinicians and social workers for targeted support during operations");
    addBullet("Diversified Response Teams — Social workers, park rangers, and community responders handling calls that don't require sworn officers");
    y += 4;
    addBody("High Utilizer Population: The City's plan identifies individuals with complex needs — mental health, substance use, trauma, chronic homelessness — who cycle through law enforcement, jails, ERs, and shelters. SLCPD accounts for 28% of Salt Lake County jail bookings, with 47% involving individuals experiencing homelessness. Breaking this cycle requires coordinated action across the entire SIM.");

    y += 20;
    addPageIfNeeded(60);
    doc.setDrawColor(34, 130, 201);
    doc.setLineWidth(1);
    doc.line(margin, y, pageWidth - margin, y);
    y += 20;
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.setFont("helvetica", "italic");
    doc.text("This document is a working draft (Version 0.9). It is expected that leadership and the strategy", margin, y);
    y += 12;
    doc.text("committee will validate, invalidate, identify gaps, and adjust priorities.", margin, y);

    doc.save("SLCPD_Adaptive_Public_Safety_Strategy.pdf");
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white" ref={contentRef}>
      <Navigation />

      <section className="bg-slc-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-slc-blue rounded-full blur-3xl"></div>
          <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10 text-center">
          <Badge className="bg-white/15 text-white border border-white/30 mb-6 text-xs tracking-widest uppercase backdrop-blur-md">
            Internal Working Document — Phase 1
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-white mb-4 max-w-3xl mx-auto leading-tight" data-testid="text-strategy-title">
            Adaptive Public Safety Strategy
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Salt Lake City Police Department
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button
              onClick={handleDownloadPdf}
              className="bg-slc-blue hover:bg-slc-blue/90 text-white font-semibold gap-2"
              data-testid="button-download-pdf"
            >
              <Download className="w-4 h-4" /> Download PDF
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 text-white/40 text-sm mt-6">
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Version 0.9</span>
            <span className="w-1 h-1 rounded-full bg-white/30"></span>
            <span className="flex items-center gap-2"><Eye className="w-4 h-4" /> Internal Use Only</span>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-6xl">

        <nav className="mb-16 bg-slate-50 rounded-xl p-6 border border-slate-200">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Table of Contents</h2>
          <div className="grid sm:grid-cols-2 gap-1">
            {tocItems.map((item, i) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-slc-blue hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <span className="text-xs text-slate-400 font-mono w-5">{i + 1}.</span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200">
            <a href="/strategy-teams" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slc-blue hover:bg-blue-50 transition-colors font-medium" data-testid="link-strategy-teams">
              <Layers className="w-4 h-4" />
              View Strategy by Team — drill into focus areas by team/unit →
            </a>
          </div>
        </nav>

        <article className="prose-layout space-y-16">

          <section id="purpose" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              1. Purpose & Intent
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-4">
              The Salt Lake City Police Department operates in a complex, rapidly changing environment. As Utah's Capital City police department, SLCPD must deliver day-to-day neighborhood safety while also managing large-scale events, demonstrations, major incidents, and heightened public scrutiny.
            </p>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              Traditional static multi-year plans are increasingly ineffective in this environment. This document establishes an <strong className="text-slc-navy">Adaptive Public Safety Strategy</strong> designed to:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: Target, text: "Provide clear strategic direction without locking into outdated assumptions" },
                { icon: Users, text: "Align people, resources, and priorities around outcomes that matter" },
                { icon: TrendingUp, text: "Support frequent review, learning, and course correction" },
                { icon: Shield, text: "Maintain legitimacy and consent through professionalism and accountability" },
                { icon: Layers, text: "Build institutional resilience to withstand leadership transitions and external pressures" },
                { icon: BarChart3, text: "Establish measurable benchmarks that connect daily work to strategic outcomes" },
                { icon: Activity, text: "Foster a culture of continuous improvement driven by data and employee input" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <item.icon className="w-5 h-5 text-slc-blue shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <SectionNotes sectionId="purpose" sectionLabel="Purpose & Intent" />
          </section>

          <section id="foundation" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              2. Enduring Foundation
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-slc-navy rounded-xl p-6 text-white">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-3">Mission</div>
                <p className="text-lg font-serif font-bold leading-snug">
                  Protecting Utah's Capital City by serving with strength and purpose.
                </p>
              </div>
              <div className="bg-slc-navy rounded-xl p-6 text-white">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-3">Vision</div>
                <p className="text-lg font-serif font-bold leading-snug">
                  Working together to build a community where everyone is safe, supported, and accountable.
                </p>
              </div>
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Strategic Pillars</h3>

            <div className="relative">
              <div className="bg-slc-navy text-white text-center py-3 rounded-t-xl font-serif font-bold text-sm tracking-widest uppercase">
                Mission: Protecting Utah's Capital City
              </div>

              <div className="grid md:grid-cols-3 border-x-2 border-slc-navy">
                {[
                  { icon: Users, title: "Our People", desc: "Supporting and empowering the workforce that delivers public safety.", accent: "bg-slc-blue", lightBg: "bg-blue-50" },
                  { icon: Heart, title: "Our Community", desc: "Strengthening safety, trust, and collaboration.", accent: "bg-emerald-500", lightBg: "bg-emerald-50" },
                  { icon: Zap, title: "Our Future", desc: "Ensuring readiness, resilience, and modernization.", accent: "bg-violet-500", lightBg: "bg-violet-50" },
                ].map((pillar, i) => (
                  <div key={i} className="flex flex-col items-center text-center relative">
                    <div className={`w-full ${pillar.accent} py-2`}>
                      <pillar.icon className="w-5 h-5 text-white mx-auto" />
                    </div>
                    <div className={`w-full flex-1 ${pillar.lightBg} px-5 py-6 flex flex-col items-center ${i < 2 ? "md:border-r-2 md:border-slc-navy/10" : ""}`}>
                      <div className={`w-1 h-8 ${pillar.accent} rounded-full mb-4 opacity-40`}></div>
                      <h4 className="font-bold text-slc-navy text-lg mb-2 font-serif">{pillar.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                      <div className={`w-1 h-8 ${pillar.accent} rounded-full mt-4 opacity-40`}></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slc-navy text-white text-center py-3 rounded-b-xl">
                <span className="text-xs font-bold tracking-widest uppercase text-slc-gold">Service &bull; Empathy &bull; Respect &bull; Valor &bull; Excellence</span>
              </div>
            </div>
            <SectionNotes sectionId="foundation" sectionLabel="Enduring Foundation" />
          </section>

          <section id="context" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              3. Capital City Context & Consent of the People
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              SLCPD's role as a Capital City police department creates unique responsibilities that extend beyond traditional municipal policing. Effective policing in this environment requires more than enforcement outcomes — it requires maintaining the consent of the people through fair, constitutional, and professional policing.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {[
                "Increased visibility and scrutiny",
                "Frequent demonstrations and public order events",
                "Large-scale civic, cultural, and sporting events",
                "Coordination with local, state, federal, and private partners",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-slc-blue shrink-0" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <blockquote className="border-l-4 border-slc-blue pl-6 py-2 bg-blue-50/50 rounded-r-lg">
              <p className="text-slate-700 italic leading-relaxed">
                "Legitimacy, restraint, communication, and accountability are <strong>operational requirements</strong> — not secondary considerations."
              </p>
            </blockquote>
            <SectionNotes sectionId="context" sectionLabel="Capital City Context" />
          </section>

          <section id="model" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              4. Adaptive Strategy Model
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              This strategy operates across three interconnected planning horizons simultaneously, allowing SLCPD to remain flexible while maintaining strategic coherence.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { horizon: "1-Year", title: "Action Plan", desc: "Operational priorities with defined ownership. Reviewed quarterly.", accent: "border-t-4 border-t-slc-blue" },
                { horizon: "3-Year", title: "Strategic Outlook", desc: "Medium-term capability development. Reviewed annually.", accent: "border-t-4 border-t-emerald-500" },
                { horizon: "5-Year", title: "Vision", desc: "Outcome-based description of success. Reviewed every 2-3 years.", accent: "border-t-4 border-t-violet-500" },
              ].map((h, i) => (
                <div key={i} className={`bg-white rounded-xl border border-slate-200 p-6 shadow-sm ${h.accent}`}>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{h.horizon}</span>
                  <h3 className="text-lg font-bold text-slc-navy mt-2 mb-2">{h.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
            <SectionNotes sectionId="model" sectionLabel="Adaptive Strategy Model" />
          </section>

          <section id="vision" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              5. Five-Year Vision of Success
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              If this strategy is successful, the following conditions will exist:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: Users, text: "A stable, resilient organization with sustainable staffing" },
                { icon: GraduationCap, text: "Strong leadership pipelines prepared for the future" },
                { icon: TrendingUp, text: "Reduced violent crime, traffic fatalities, and repeat victimization" },
                { icon: HandshakeIcon, text: "Community members report increased trust and confidence" },
                { icon: Shield, text: "Major events and critical incidents managed safely and professionally" },
                { icon: BarChart3, text: "Technology and data improve service delivery without increasing burden" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <item.icon className="w-5 h-5 text-slc-blue shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <SectionNotes sectionId="vision" sectionLabel="Five-Year Vision" />
          </section>

          {/* Year 1 Pillars */}
          {([
            {
              id: "people", num: "6", pillarName: "Our People", color: "blue",
              icon: Users,
              goal: "Stabilize and strengthen the workforce through clear expectations, development, and support.",
              focusAreas: [
                { title: "Performance management framework", icon: FileCheck },
                { title: "Professional standards modernization", icon: Shield },
                { title: "Recruiting and retention strategy", icon: Users },
                { title: "Leadership & supervisor development", icon: GraduationCap },
                { title: "Wellness and health initiatives", icon: Activity },
                { title: "Career pathways & People Development Team", icon: TrendingUp },
                { title: "Succession planning & leadership pipeline", icon: TrendingUp },
                { title: "Civilianization & alternative service delivery", icon: Users },
              ],
              metrics: ["Vacancy rate", "Attrition by years of service", "Training completion", "Performance review completion", "Employee engagement", "Injury & sick-leave trends", "Cohort distribution balance", "Civilianization ratio"],
            },
            {
              id: "community", num: "7", pillarName: "Our Community", color: "emerald",
              icon: Heart,
              goal: "Improve safety outcomes while strengthening trust, accountability, and partnership.",
              focusAreas: [
                { title: "Crime reduction & hot-spot strategies", icon: Target },
                { title: "Traffic safety & fatality reduction", icon: Truck },
                { title: "Community-oriented policing", icon: HandshakeIcon },
                { title: "Transparency, communication & data sharing", icon: BarChart3 },
                { title: "Community education and outreach", icon: MessageSquare },
                { title: "Support for victims & vulnerable populations", icon: Heart },
                { title: "Community Impact Division (CID) & downtown safety", icon: Shield },
                { title: "Diversified response & co-responder integration", icon: Users },
              ],
              metrics: ["Violent crime rates", "Repeat calls for service", "Traffic fatalities", "Clearance rates", "Community trust indicators", "Response-time reliability", "High utilizer contact reduction", "Diversified response call diversion rate"],
            },
            {
              id: "future", num: "8", pillarName: "Our Future", color: "violet",
              icon: Zap,
              goal: "Increase readiness, resilience, and efficiency through modernization and preparedness.",
              focusAreas: [
                { title: "Technology & modernization roadmap", icon: Layers },
                { title: "Real-Time Crime Center (RTCC) capability", icon: Radio },
                { title: "Public Order Unit (POU) readiness", icon: Shield },
                { title: "Planned & unplanned event preparedness", icon: Clock },
                { title: "Fleet, equipment & facilities modernization", icon: Truck },
                { title: "Data, analytics & performance dashboards", icon: BarChart3 },
              ],
              metrics: ["Event readiness benchmarks", "POU training currency", "After-action review completion", "Fleet availability", "Technology uptime & adoption"],
            },
          ] as const).map((pillar) => {
            const colorStyles: Record<string, { border: string; bg: string; iconColor: string }> = {
              blue: { border: "border-b-slc-blue", bg: "bg-blue-50", iconColor: "text-slc-blue" },
              emerald: { border: "border-b-emerald-500", bg: "bg-emerald-50", iconColor: "text-emerald-600" },
              violet: { border: "border-b-violet-500", bg: "bg-violet-50", iconColor: "text-violet-600" },
            };
            const cs = colorStyles[pillar.color];

            return (
              <section key={pillar.id} id={pillar.id} className="scroll-mt-24">
                <h2 className={`text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 ${cs.border}`}>
                  {pillar.num}. Year-One Action Plan — {pillar.pillarName}
                </h2>
                <blockquote className={`${cs.bg} border-l-4 ${cs.border.replace("border-b-", "border-l-")} pl-5 py-3 rounded-r-lg mb-6`}>
                  <p className="text-slate-700 font-medium italic">{pillar.goal}</p>
                </blockquote>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Focus Areas</h3>
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {pillar.focusAreas.map((area, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <area.icon className={`w-4 h-4 ${cs.iconColor} shrink-0 mt-0.5`} />
                      <span className="text-sm text-slate-700">{area.title}</span>
                    </div>
                  ))}
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Example Metrics</h3>
                <div className="flex flex-wrap gap-2">
                  {pillar.metrics.map((m, i) => (
                    <span key={i} className="text-xs bg-slate-100 border border-slate-200 rounded-full px-3 py-1 text-slate-600">{m}</span>
                  ))}
                </div>
                <SectionNotes sectionId={pillar.id} sectionLabel={pillar.pillarName} />
              </section>
            );
          })}

          <section id="pou" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              9. Public Order Unit (POU)
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              The Public Order Unit is a core operational capability for a Capital City police department. POU readiness is assessed operationally, not symbolically.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Maintaining trained, equipped, and deployable POU resources",
                "Emphasizing constitutional policing & proportional response",
                "Integrating de-escalation into all POU operations",
                "Coordinating with intelligence, event planning & partners",
                "Conducting after-action reviews & continuous improvement",
                "Reinforcing legitimacy and the consent of the people",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-slc-blue shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <SectionNotes sectionId="pou" sectionLabel="Public Order Unit" />
          </section>

          <section id="juvenile-dv" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-gold">
              10. Juvenile Intervention & Domestic Violence Prevention
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-4">
              Juvenile crime and domestic violence are deeply interconnected issues that demand a strategic, prevention-first approach. Research consistently shows that youth exposed to domestic violence are significantly more likely to engage in delinquent behavior, join gangs, use drugs, and ultimately enter the criminal justice system. Breaking this cycle is not just a policing objective — it is a community imperative.
            </p>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              SLCPD must develop a comprehensive strategy that addresses the root causes driving juveniles toward crime while simultaneously strengthening the department's response to domestic violence — recognizing that these two issues often share the same households, the same neighborhoods, and the same vulnerable populations.
            </p>

            <blockquote className="border-l-4 border-slc-gold pl-6 py-2 bg-amber-50/50 rounded-r-lg mb-8">
              <p className="text-slate-700 italic leading-relaxed">
                "The most effective way to reduce future crime is to intervene early — before a juvenile's first arrest, before a cycle of violence becomes generational, and before prison becomes the only path a young person can see."
              </p>
            </blockquote>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">The Juvenile-to-Prison Pipeline</h3>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-4">
              Without intervention, at-risk youth follow a predictable trajectory: exposure to violence or neglect at home, disengagement from school, association with gang-involved peers, substance use, escalating criminal behavior, and eventual incarceration. SLCPD's strategy must target multiple points along this pipeline to disrupt the pattern.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                <h4 className="font-bold text-red-900 text-sm mb-3 flex items-center gap-2">
                  <AlertTriangleIcon className="w-4 h-4 text-red-600" />
                  Risk Factors Driving Juvenile Crime
                </h4>
                <ul className="text-xs text-slate-700 space-y-2">
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> Exposure to domestic violence and family instability</li>
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> Gang recruitment targeting vulnerable, unsupervised youth</li>
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> Substance abuse — both personal use and family environment</li>
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> Lack of employment opportunities and economic instability</li>
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> School disengagement, truancy, and academic failure</li>
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> Inadequate access to mental health and counseling resources</li>
                  <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-red-400 shrink-0 mt-0.5" /> Repeat victimization with no intervention or follow-up</li>
                </ul>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                <h4 className="font-bold text-emerald-900 text-sm mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  Protective Factors That Keep Youth Out of Prison
                </h4>
                <ul className="text-xs text-slate-700 space-y-2">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> Stable, violence-free home environment</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> Positive mentorship from adults (coaches, officers, teachers)</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> Access to employment, job training, and skill-building programs</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> Early intervention at first contact with law enforcement</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> School-based programs and re-engagement pathways</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> Accessible substance abuse treatment and counseling</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" /> Community-based alternatives to detention and incarceration</li>
                </ul>
              </div>
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Strategic Focus Areas</h3>
            <div className="space-y-4 mb-8">
              {[
                {
                  title: "Gang Prevention & Intervention",
                  desc: "Develop a multi-pronged anti-gang strategy that combines enforcement with prevention. Partner with schools, community organizations, and families to identify at-risk youth before gang affiliation takes hold. Expand the use of gang intervention specialists and create pathways out for youth already involved.",
                  icon: Shield,
                },
                {
                  title: "Youth Employment & Economic Opportunity",
                  desc: "Work with Salt Lake City economic development partners, local businesses, and nonprofits to create job training, internship, and employment programs for at-risk youth ages 14–21. When young people have legitimate economic opportunity, the pull of criminal activity weakens significantly.",
                  icon: TrendingUp,
                },
                {
                  title: "Domestic Violence Response & Prevention",
                  desc: "Strengthen SLCPD's domestic violence response protocols with a focus on children in the home. Every DV call should trigger an assessment of juvenile welfare. Expand partnerships with victim advocacy organizations, shelters, and child protective services. Develop a lethality assessment protocol to identify the highest-risk households.",
                  icon: Heart,
                },
                {
                  title: "Substance Abuse & Drug Prevention",
                  desc: "Address the intersection of juvenile crime and substance abuse through prevention education, diversion programs, and referral pathways to treatment. Coordinate with schools on drug awareness and with health services on youth-specific treatment options. Target drug distribution networks that exploit minors.",
                  icon: Activity,
                },
                {
                  title: "School Resource & Engagement Programs",
                  desc: "Redefine the School Resource Officer (SRO) role to emphasize mentorship, trust-building, and early intervention rather than enforcement. Partner with the Salt Lake City School District on truancy intervention, threat assessment teams, and restorative justice alternatives to suspension and expulsion.",
                  icon: GraduationCap,
                },
                {
                  title: "Mental Health & Trauma-Informed Response",
                  desc: "Recognize that most juvenile offenders and DV victims carry significant trauma. Train officers in trauma-informed policing for juvenile contacts. Expand co-responder models to include juvenile-specific crisis intervention. Connect families to long-term counseling and support services.",
                  icon: Users,
                },
                {
                  title: "Diversion & Restorative Justice Programs",
                  desc: "Develop formal diversion programs for first-time juvenile offenders that provide accountability without creating a criminal record. Implement restorative justice circles that involve victims, offenders, and community members. Measure success by recidivism rates, not just arrest numbers.",
                  icon: HandshakeIcon,
                },
                {
                  title: "Community & Faith-Based Partnerships",
                  desc: "Leverage Salt Lake City's strong faith-based and nonprofit community to provide wraparound services for at-risk youth and DV-affected families. Establish formal referral networks and co-located services at community centers, schools, and places of worship.",
                  icon: Landmark,
                },
              ].map((area, i) => (
                <div key={i} className="flex items-start gap-4 p-5 bg-white border border-slate-200 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-slc-gold/10 flex items-center justify-center shrink-0">
                    <area.icon className="w-5 h-5 text-slc-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slc-navy text-sm mb-1">{area.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{area.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">The Domestic Violence – Juvenile Crime Connection</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {[
                  { stat: "60%", label: "of juvenile offenders have witnessed or experienced domestic violence" },
                  { stat: "3x", label: "more likely to become involved in crime when raised in a violent household" },
                  { stat: "70%", label: "of youth in detention report exposure to family violence or substance abuse" },
                  { stat: "2x", label: "more likely to use drugs or alcohol when domestic violence is present in the home" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 bg-white rounded-lg border border-slate-200">
                    <div className="text-3xl font-black text-slc-navy mb-1">{item.stat}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 italic text-center">National research data — SLCPD should establish local baseline metrics through data collection and community assessment.</p>
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Recommended Actions</h3>
            <div className="space-y-3 mb-6">
              {[
                { action: "Create a Juvenile Intervention Unit", detail: "Establish a dedicated team combining sworn officers, social workers, and community liaisons focused exclusively on juvenile crime prevention, gang intervention, and at-risk youth outreach.", priority: "high" },
                { action: "Implement a DV-to-Juvenile Welfare Protocol", detail: "Every domestic violence response should include a standardized assessment of children in the household with automatic referral to youth services, school counselors, and mental health providers.", priority: "high" },
                { action: "Launch a Youth Diversion Program", detail: "Partner with juvenile courts, the DA's office, and community organizations to create formal pre-arrest and post-arrest diversion pathways that prioritize rehabilitation over incarceration for eligible offenses.", priority: "high" },
                { action: "Expand Youth Employment Partnerships", detail: "Develop MOUs with local businesses, trade programs, and city departments to create paid employment and apprenticeship opportunities specifically for at-risk and justice-involved youth.", priority: "medium" },
                { action: "Establish Anti-Gang Mentorship Program", detail: "Recruit and train mentors — including former gang members, community leaders, and officers — to work directly with gang-involved or gang-at-risk youth through structured mentorship and case management.", priority: "medium" },
                { action: "Deploy Trauma-Informed Training Department-Wide", detail: "Require all officers to complete training on trauma-informed policing for juvenile contacts and domestic violence situations, with annual refresher courses.", priority: "medium" },
                { action: "Build a Community Resource Referral Network", detail: "Create a centralized database and referral system connecting SLCPD with shelters, treatment centers, job programs, counseling services, and faith-based organizations for rapid warm handoffs.", priority: "medium" },
              ].map((item, i) => (
                <div key={i} className={`rounded-xl border p-4 flex items-start gap-4 ${item.priority === "high" ? "border-red-200 bg-red-50/50" : "border-amber-200 bg-amber-50/50"}`}>
                  <div className={`w-2 h-2 rounded-full shrink-0 mt-2 ${item.priority === "high" ? "bg-red-500" : "bg-amber-500"}`}></div>
                  <div>
                    <h4 className="font-bold text-slc-navy text-sm mb-1">{item.action}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${item.priority === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                    {item.priority}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-slc-navy rounded-xl p-6 text-white">
              <div className="flex items-start gap-4">
                <Target className="w-6 h-6 text-slc-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-lg mb-2">Measuring Success</h4>
                  <p className="text-white/70 text-sm leading-relaxed mb-3">
                    Success in juvenile intervention and domestic violence prevention should be measured not by arrests, but by outcomes that demonstrate lives changed and cycles broken:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Juvenile recidivism rates", "Diversion program completion", "DV repeat call reduction", "Youth employment placement", "School re-engagement rates", "Gang exit program participation", "Referral-to-service completion", "Juvenile detention alternatives used"].map((m, i) => (
                      <span key={i} className="text-xs bg-white/10 border border-white/20 rounded-full px-3 py-1 text-white/80">{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <SectionNotes sectionId="juvenile-dv" sectionLabel="Juvenile Intervention & Domestic Violence" />
          </section>

          <section id="comparison" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              11. How SLCPD Compares
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              Major city police departments and Utah state agencies share common strategic themes. This comparison shows how SLCPD's adaptive approach aligns with — and builds on — strategies used by peer organizations.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden min-w-[700px]">
                <thead>
                  <tr className="bg-slc-navy text-white">
                    <th className="text-left p-3 font-semibold">Strategic Theme</th>
                    <th className="text-center p-3 font-semibold">SLCPD</th>
                    <th className="text-center p-3 font-semibold">Denver PD</th>
                    <th className="text-center p-3 font-semibold">Boise PD</th>
                    <th className="text-center p-3 font-semibold">Austin PD</th>
                    <th className="text-center p-3 font-semibold">Phoenix PD</th>
                    <th className="text-center p-3 font-semibold">Utah DOC</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { theme: "Workforce & Retention", slcpd: true, denver: true, boise: true, austin: true, phoenix: false, doc: true },
                    { theme: "Community Trust & Engagement", slcpd: true, denver: true, boise: true, austin: true, phoenix: true, doc: true },
                    { theme: "Crime Reduction Strategies", slcpd: true, denver: true, boise: false, austin: true, phoenix: true, doc: false },
                    { theme: "Technology & Data-Driven Ops", slcpd: true, denver: true, boise: true, austin: false, phoenix: true, doc: true },
                    { theme: "Officer Wellness & Development", slcpd: true, denver: false, boise: true, austin: true, phoenix: false, doc: true },
                    { theme: "Transparency & Accountability", slcpd: true, denver: true, boise: false, austin: true, phoenix: false, doc: true },
                    { theme: "Facilities & Infrastructure", slcpd: false, denver: false, boise: true, austin: false, phoenix: false, doc: false },
                    { theme: "De-escalation & Behavioral Health", slcpd: true, denver: false, boise: true, austin: false, phoenix: false, doc: false },
                    { theme: "Adaptive / Living Strategy Model", slcpd: true, denver: false, boise: false, austin: false, phoenix: false, doc: false },
                    { theme: "Capital City / Public Order Focus", slcpd: true, denver: false, boise: false, austin: false, phoenix: false, doc: false },
                    { theme: "Major Event Preparedness", slcpd: true, denver: false, boise: false, austin: false, phoenix: false, doc: false },
                    { theme: "Juvenile Intervention & Prevention", slcpd: true, denver: true, boise: false, austin: true, phoenix: true, doc: true },
                    { theme: "Domestic Violence Strategy", slcpd: true, denver: true, boise: true, austin: true, phoenix: true, doc: false },
                    { theme: "Multi-Phase Implementation", slcpd: true, denver: false, boise: false, austin: false, phoenix: false, doc: false },
                    { theme: "Workload-Based Staffing Analysis", slcpd: true, denver: false, boise: false, austin: false, phoenix: false, doc: false },
                    { theme: "Sequential Intercept Model Alignment", slcpd: true, denver: false, boise: false, austin: false, phoenix: false, doc: false },
                    { theme: "High Utilizer / Repeat Offender Strategy", slcpd: true, denver: true, boise: false, austin: false, phoenix: true, doc: true },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="p-3 font-medium text-slc-navy">{row.theme}</td>
                      <td className="p-3 text-center">{row.slcpd ? <CheckCircle2 className="w-5 h-5 text-slc-blue mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                      <td className="p-3 text-center">{row.denver ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                      <td className="p-3 text-center">{row.boise ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                      <td className="p-3 text-center">{row.austin ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                      <td className="p-3 text-center">{row.phoenix ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                      <td className="p-3 text-center">{row.doc ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <span className="text-slate-300">—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h4 className="font-bold text-slc-navy mb-2 text-sm">Denver PD Highlights</h4>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> Place Network Investigations (PNI) for violence reduction</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> Trust Patrols for community engagement in low-trust areas</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> Goal to reach 1,639 officers by 2028</li>
                  <li className="flex items-start gap-2"><span className="text-amber-500 shrink-0 mt-0.5">!</span> Audit found gaps in measurable targets and staffing models</li>
                </ul>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h4 className="font-bold text-slc-navy mb-2 text-sm">Boise PD Highlights</h4>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> ICAT de-escalation training for mental health crises</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> Behavioral Health Response Team expansion</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> Facilities master plan with new stations</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> Goal: respond to all emergency calls under 4 minutes</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
              <h3 className="font-bold text-slc-navy mb-3">What sets SLCPD apart</h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                While most departments produce traditional static plans, SLCPD's strategy is designed to be <strong>adaptive by design</strong> — built for quarterly review, committee validation, and course correction. The Capital City focus, POU readiness, and major event preparedness elements are unique to SLCPD's operating context. Denver's PNI model and Boise's behavioral health approach offer valuable lessons worth monitoring.
              </p>
              <div className="flex flex-wrap gap-3 text-xs">
                <a href="https://denver.prelive.opencities.com/files/assets/public/v/2/police-department/images/strategic-plan-2023-2027.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slc-blue hover:underline">
                  Denver PD Plan <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://www.cityofboise.org/residents/public-safety/public-safety-five-year-plan-summary-proposal/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slc-blue hover:underline">
                  Boise PD Plan <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://www.austintexas.gov/page/austin-police-department-strategic-plan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slc-blue hover:underline">
                  Austin PD Plan <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://www.phoenix.gov/content/dam/phoenix/policesite/documents/2024CrimeReductionPlan.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slc-blue hover:underline">
                  Phoenix PD Plan <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://corrections.utah.gov/wp-content/uploads/Strategic-Plan-24_v20.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slc-blue hover:underline">
                  Utah DOC Plan <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <SectionNotes sectionId="comparison" sectionLabel="How We Compare" />
          </section>

          <section id="gaps" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              12. Strategic Gaps & Major Events
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              A candid assessment of areas where the current strategy may need strengthening — including high-profile events on the horizon that will require dedicated planning, resourcing, and interagency coordination.
            </p>

            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-red-900 mb-1 flex items-center gap-2">
                <AlertTriangleIcon className="w-5 h-5 text-red-600" />
                Major Events Requiring Strategic Planning
              </h3>
              <p className="text-sm text-red-800/70 mb-5">These events will place significant demands on SLCPD resources and require advance planning well beyond normal operations.</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white border border-red-100 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-slc-navy flex items-center justify-center">
                      <Landmark className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slc-navy text-sm">Salt Lake Temple Open House</h4>
                      <span className="text-xs text-slate-500">Anticipated near-term</span>
                    </div>
                  </div>
                  <ul className="text-xs text-slate-700 space-y-2">
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Millions of visitors expected over several months in the downtown core</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Traffic management, pedestrian safety, and crowd control around Temple Square</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Extended overtime and staffing implications over a multi-month period</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Coordination with The Church of Jesus Christ of Latter-day Saints security, UTA, and UHP</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Potential protest management and First Amendment activity</li>
                  </ul>
                </div>

                <div className="bg-white border border-red-100 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-slc-navy flex items-center justify-center">
                      <Medal className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slc-navy text-sm">2034 Winter Olympics</h4>
                      <span className="text-xs text-slate-500">Salt Lake City — 2034</span>
                    </div>
                  </div>
                  <ul className="text-xs text-slate-700 space-y-2">
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Largest security operation in SLCPD history — global attention and threat profile</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Multi-year planning horizon starting now for staffing, training, and infrastructure</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Interagency coordination with FBI, Secret Service, DHS, USSS, UHP, and National Guard</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Venue security, transportation corridors, dignitary protection, and counter-terrorism</li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-3 h-3 text-slc-blue shrink-0 mt-0.5" /> Opportunity to build lasting infrastructure, partnerships, and operational capacity</li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Identified Strategic Gaps</h3>
            <div className="space-y-3 mb-6">
              {[
                { gap: "Facilities & Infrastructure Planning", detail: "Boise PD has a dedicated facilities master plan. SLCPD's strategy does not currently address facility readiness, station placement, or long-term infrastructure needs.", severity: "high" },
                { gap: "Major Event Planning Timeline", detail: "No dedicated planning workstream exists for the Temple Open House or 2034 Olympics. These events require multi-year lead time for staffing models, mutual aid agreements, and operational planning.", severity: "high" },
                { gap: "Response Time Benchmarks", detail: "Boise PD targets under 4 minutes for emergency calls. SLCPD's strategy references response-time reliability but lacks specific measurable benchmarks.", severity: "medium" },
                { gap: "Behavioral Health Integration", detail: "Boise PD is expanding its Behavioral Health Response Team with dedicated clinicians. SLCPD should consider a similar co-responder model if not already in place.", severity: "medium" },
                { gap: "Place-Based Violence Reduction", detail: "Denver PD's Place Network Investigations (PNI) model targets locations rather than individuals. This evidence-based approach could complement SLCPD's hot-spot strategies.", severity: "medium" },
                { gap: "Interagency Olympics Planning Committee", detail: "Planning for 2034 should begin now with a dedicated liaison role and interagency coordination framework — including federal, state, and international partners.", severity: "high" },
                { gap: "Budget & Resource Forecasting", detail: "The Temple Open House and Olympics will require significant budget forecasting for overtime, equipment, technology, and mutual aid. This is not addressed in the current strategy.", severity: "high" },
                { gap: "Workload-Based Staffing Model", detail: "The COPS Office recommends workload-based allocation as the most evidence-based approach to determining staffing levels. SLCPD should conduct a formal workload analysis to objectively assess whether current staffing meets actual demand.", severity: "medium" },
                { gap: "High Utilizer Intervention Strategy", detail: "The City's Public Safety Plan identifies a critical population cycling through law enforcement, jails, ERs, and shelters. SLCPD needs a formalized strategy for coordinated intervention with courts, treatment providers, and re-entry services to reduce repeat contacts.", severity: "high" },
              ].map((item, i) => (
                <div key={i} className={`rounded-xl border p-4 flex items-start gap-4 ${item.severity === "high" ? "border-red-200 bg-red-50/50" : "border-amber-200 bg-amber-50/50"}`}>
                  <div className={`w-2 h-2 rounded-full shrink-0 mt-2 ${item.severity === "high" ? "bg-red-500" : "bg-amber-500"}`}></div>
                  <div>
                    <h4 className="font-bold text-slc-navy text-sm mb-1">{item.gap}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${item.severity === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                    {item.severity}
                  </span>
                </div>
              ))}
            </div>

            <blockquote className="border-l-4 border-slc-gold pl-6 py-2 bg-amber-50/50 rounded-r-lg">
              <p className="text-slate-700 italic leading-relaxed text-sm">
                "These gaps are not failures — they are <strong>opportunities for the strategy committee to prioritize</strong>. The adaptive model is designed to incorporate new priorities as they emerge. The Temple Open House and 2034 Olympics should be treated as strategic accelerators that drive capability development across all three pillars."
              </p>
            </blockquote>

            <SectionNotes sectionId="gaps" sectionLabel="Strategic Gaps & Major Events" />
          </section>

          <section id="roadmap" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              13. Multi-Phase Roadmap
            </h2>
            <div className="space-y-3">
              {[
                { phase: "Phase 1", desc: "Strategy framework & initial priorities", status: "Current" },
                { phase: "Phase 2", desc: "Metrics, dashboards & governance refinement — aligned with City Public Safety Plan tracking", status: "" },
                { phase: "Phase 3", desc: "Capability maturity & operational integration", status: "" },
                { phase: "Phase 4", desc: "Public-facing transparency & reporting", status: "" },
                { phase: "Phase 5", desc: "Ongoing adaptive review & renewal", status: "" },
              ].map((p, i) => (
                <div key={i} className={`rounded-xl border p-5 flex items-center gap-4 ${i === 0 ? "bg-slc-navy text-white border-slc-navy" : "bg-white border-slate-200"}`}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${i === 0 ? "bg-slc-blue text-white" : "bg-slate-100 text-slate-400"}`}>
                    {i + 1}
                  </div>
                  <div className="grow">
                    <span className={`text-xs font-bold uppercase tracking-wider ${i === 0 ? "text-blue-300" : "text-slate-400"}`}>{p.phase}</span>
                    <div className={`font-semibold ${i === 0 ? "text-white" : "text-slc-navy"}`}>{p.desc}</div>
                  </div>
                  {p.status && <Badge className="bg-blue-400/30 text-white border-blue-400/50 shrink-0">{p.status}</Badge>}
                </div>
              ))}
            </div>
            <SectionNotes sectionId="roadmap" sectionLabel="Multi-Phase Roadmap" />
          </section>

          <section id="next-steps" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-gold">
              14. Suggested Next Steps
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              Based on the strategic gaps, peer comparisons, and current operational priorities, the following actions are recommended for the strategy committee's consideration.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  priority: "Immediate",
                  color: "bg-red-500",
                  borderColor: "border-l-red-500",
                  items: [
                    { title: "Establish a Major Events Planning Workstream", desc: "Create a dedicated cross-functional team for the Temple Open House and 2034 Olympics. Assign a project lead and begin scoping interagency coordination requirements." },
                    { title: "Convene Strategy Committee for Document Review", desc: "Schedule a formal review session with leadership to validate, challenge, and refine the priorities outlined in this working draft." },
                    { title: "Define Response Time Benchmarks", desc: "Establish measurable response-time targets for priority calls (e.g., under 5 minutes for emergency calls) to close the gap identified in peer comparisons." },
                    { title: "Align SLCPD Strategy with City Public Safety Plan", desc: "Ensure SLCPD's adaptive strategy is fully integrated with the City's January 2025 Public Safety Plan, particularly around the Sequential Intercept Model, High Utilizer intervention, and CID/VCAT/CCT operational coordination." },
                  ],
                },
                {
                  priority: "Short-Term (60–90 Days)",
                  color: "bg-amber-500",
                  borderColor: "border-l-amber-500",
                  items: [
                    { title: "Launch Phase 2 Metrics & Dashboards", desc: "Identify 10–15 key performance indicators across all three pillars and begin building operational dashboards for quarterly review." },
                    { title: "Develop Budget Forecasting Model", desc: "Create a multi-year budget projection that accounts for Temple Open House overtime, Olympics preparation costs, and technology modernization investments." },
                    { title: "Assess Behavioral Health Co-Responder Model", desc: "Evaluate feasibility of expanding or establishing a Behavioral Health Response Team similar to Boise PD's model, including clinician staffing requirements." },
                    { title: "Formalize POU Training Calendar", desc: "Establish a recurring POU training schedule with readiness assessments to ensure deployable capacity for major events and civil unrest scenarios." },
                  ],
                },
                {
                  priority: "Medium-Term (6–12 Months)",
                  color: "bg-slc-blue",
                  borderColor: "border-l-slc-blue",
                  items: [
                    { title: "Publish Facilities & Infrastructure Assessment", desc: "Conduct a comprehensive review of station conditions, fleet status, and technology infrastructure. Develop a prioritized capital improvement plan." },
                    { title: "Pilot Place-Based Violence Reduction Program", desc: "Adapt Denver PD's Place Network Investigations (PNI) model for Salt Lake City's hot-spot areas. Measure impact on repeat calls for service." },
                    { title: "Establish Olympics Interagency Liaison Role", desc: "Designate a senior officer as the primary liaison for 2034 Olympics planning with FBI, Secret Service, DHS, UHP, and international security partners." },
                    { title: "Launch Public-Facing Transparency Dashboard", desc: "Begin development of a community-accessible dashboard showing key crime, response, and accountability metrics — aligning with Phase 4 of the roadmap." },
                    { title: "Conduct Workforce Engagement Survey", desc: "Measure employee satisfaction, wellness indicators, and career development needs. Use results to refine Year-One 'Our People' priorities." },
                    { title: "Establish Juvenile Intervention Unit", desc: "Create a dedicated team combining officers, social workers, and community liaisons focused on juvenile crime prevention, gang intervention, and at-risk youth outreach." },
                    { title: "Launch Youth Diversion & Employment Programs", desc: "Partner with juvenile courts, the DA's office, and local businesses to create diversion pathways and paid employment opportunities for at-risk and justice-involved youth." },
                    { title: "Implement DV-to-Juvenile Welfare Protocol", desc: "Standardize assessment of children at every domestic violence call with automatic referral to youth services, school counselors, and mental health providers." },
                  ],
                },
              ].map((group, gi) => (
                <div key={gi}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-3 h-3 rounded-full ${group.color}`}></div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">{group.priority}</h3>
                  </div>
                  <div className="space-y-3 ml-1">
                    {group.items.map((item, i) => (
                      <div key={i} className={`border-l-4 ${group.borderColor} bg-white border border-slate-200 rounded-r-xl p-4`}>
                        <h4 className="font-bold text-slc-navy text-sm mb-1">{item.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slc-navy rounded-xl p-6 text-white">
              <div className="flex items-start gap-4">
                <Target className="w-6 h-6 text-slc-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-lg mb-2">Quarterly Review Cadence</h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    These next steps should be reviewed and updated quarterly by the strategy committee. The adaptive model is designed for continuous refinement — priorities should shift as conditions change, resources become available, and new information emerges.
                  </p>
                </div>
              </div>
            </div>

            <SectionNotes sectionId="next-steps" sectionLabel="Suggested Next Steps" />
          </section>

          <section id="staffing-ecosystem" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-blue">
              15. Workforce Staffing Ecosystem
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              Effective workforce management requires viewing staffing as an interconnected ecosystem — not just a headcount problem. Drawing from federal research by the COPS Office (Wilson & Grammich, 2025), SLCPD is adopting a systems approach that considers strategy, workforce context, and operational environment as interdependent components.
            </p>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Workload-Based Staffing Analysis</h3>
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slc-blue flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Traditional staffing methods — per capita ratios, minimum staffing levels, or authorized strength — have significant limitations. SLCPD will adopt a workload-based approach that systematically analyzes staffing needs based on actual demand (calls for service), service style (how much discretionary time officers should have), and agency characteristics. This evidence-based method grounds resource allocation decisions in objectivity rather than subjective perception, enabling a conversation about what is needed rather than what is wanted.
                </p>
              </div>
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Key Ecosystem Components</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Users, title: "Civilianization & Alternative Delivery", desc: "Not all police work requires sworn officers. Civilian specialists can manage 311 systems, handle non-emergency reports, investigate traffic accidents, and respond to mental health crises — increasing budget flexibility, enhancing skill mix, and allowing sworn officers to focus on core public safety functions." },
                { icon: TrendingUp, title: "Succession Planning", desc: "Developing future leaders requires intentional planning. SLCPD will assess leadership requirements, identify personnel development needs, and create optimal career paths — ensuring continuity in management quality, which research shows is directly linked to reduced violent crime and reduced use of force." },
                { icon: Layers, title: "Cohort Distribution Management", desc: "A balanced workforce requires managing the distribution of officers across the experience continuum. Too many junior officers creates supervision strain; too many senior officers creates succession risk. SLCPD will monitor cohort balance to maintain organizational stability." },
                { icon: Target, title: "Retention as a Staffing Strategy", desc: "Retention is more cost-effective than recruitment. Given that it can take over a year to hire and train a recruit but only two weeks to lose an officer, SLCPD will invest in retention strategies including culture, leadership quality, career development, and wellness — treating retention as a primary workforce tool, not an afterthought." },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-slc-navy flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="font-bold text-slc-navy text-sm">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Six-Step Workforce Planning Model</h3>
            <div className="space-y-3 mb-8">
              {[
                "Determine efficient allocation level through workload analysis",
                "Establish workforce goals (skills, diversity, cohort balance)",
                "Assess existing circumstances vs. optimal workforce",
                "Formulate strategy balancing staffing, efficiency, and alternatives",
                "Implement strategy with operational awareness and adaptability",
                "Monitor and assess performance through continuous review",
              ].map((step, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-500 shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-sm text-slate-700 font-medium">{step}</span>
                </div>
              ))}
            </div>

            <blockquote className="border-l-4 border-slc-blue pl-6 py-2 bg-blue-50/50 rounded-r-lg">
              <p className="text-slate-600 italic leading-relaxed text-sm">
                Based on: Wilson, J.M. & Grammich, C.A. (2025). <em>Adopting a Systems Approach to Police Staffing</em>. COPS Office, U.S. Department of Justice.
              </p>
            </blockquote>

            <SectionNotes sectionId="staffing-ecosystem" sectionLabel="Workforce Staffing Ecosystem" />
          </section>

          <section id="city-plan" className="scroll-mt-24">
            <h2 className="text-2xl font-serif font-bold text-slc-navy mb-6 pb-3 border-b-2 border-slc-gold">
              16. Alignment with the City Public Safety Plan
            </h2>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-6">
              In January 2025, Salt Lake City published its Public Safety Plan — a comprehensive, system-wide strategy addressing the intersection of public safety, homelessness, and criminal justice. SLCPD plays a central role in this plan, particularly within the Sequential Intercept Model (SIM) framework that maps how individuals move through community prevention, law enforcement, courts, corrections, and re-entry.
            </p>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Sequential Intercept Model</h3>
            <p className="text-slate-600 text-[16px] leading-[1.8] mb-4">
              The SIM identifies six intercepts where intervention can reduce cycling through the criminal justice system. SLCPD operates primarily at two intercepts:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-emerald-50 rounded-xl border border-slate-200 p-6 shadow-sm border-t-4 border-t-emerald-500">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-bold text-slc-navy text-sm">Community Prevention</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">Outreach, diversion, and early intervention before law enforcement contact. SLCPD's Community Connections Team (CCT) and diversified response units — social workers, park rangers, and community responders — address needs that don't require sworn officers, connecting individuals to shelter, treatment, and support services.</p>
              </div>
              <div className="bg-blue-50 rounded-xl border border-slate-200 p-6 shadow-sm border-t-4 border-t-slc-blue">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-slc-blue flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-bold text-slc-navy text-sm">Law Enforcement</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">Targeted enforcement, public order, and crisis response. The Community Impact Division (CID) increases officer presence downtown with three objectives: reducing crime through targeted enforcement, improving livability, and building community trust. The Violent Criminal Apprehension Team (VCAT) targets gang activity, fentanyl distribution, and firearms offenses.</p>
              </div>
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Active Operational Initiatives</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Shield, title: "Community Impact Division (CID)", desc: "Launched to increase proactive policing and community outreach downtown. Three objectives: crime reduction through targeted enforcement and rapid response, improving livability by addressing public nuisances and problem locations, and building trust through visible, accessible, community-oriented policing." },
                { icon: Target, title: "Violent Criminal Apprehension Team (VCAT)", desc: "A 20-officer unit enhancing the Special Investigations Unit and Gang Unit to form a cohesive response to drug and firearm offenses — particularly fentanyl and gang-related crime. Partners with the U.S. Attorney's Office, District Attorney, and DEA Salt Lake Metro Drug Task Force." },
                { icon: Users, title: "Community Connections Team (CCT)", desc: "Highly-trained detectives paired with behavioral health clinicians and licensed clinical social workers. Provides targeted support during operations, emphasizing emergency shelter access, treatment referrals, and reducing the cycle of individuals through shelters and jails." },
                { icon: Heart, title: "Diversified Response Teams", desc: "Social workers, park rangers, and community responders who resolve calls that don't require sworn officers — freeing police to focus on core public safety. The City is conducting a systemwide efficiency analysis to better integrate these teams with SLCPD operations." },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-slc-navy flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="font-bold text-slc-navy text-sm">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">High Utilizer Population</h3>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-slc-navy mb-3 flex items-center gap-2">
                <AlertTriangleIcon className="w-5 h-5 text-amber-600" />
                Addressing the High Utilizer Population
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                The City's Public Safety Plan identifies a critical population: individuals with complex needs — mental health conditions, substance use disorders, trauma, and chronic homelessness — who cycle repeatedly through law enforcement contacts, jail bookings, emergency rooms, and shelters without meaningful intervention. SLCPD accounts for 28% of all Salt Lake County jail bookings, with 47% of those individuals self-reporting as experiencing homelessness.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Breaking this cycle requires coordinated action across the entire Sequential Intercept Model — not just at the law enforcement stage. SLCPD's strategy aligns enforcement with diversion, treatment referral, and re-entry support to reduce repeat contacts and improve outcomes for both individuals and the community.
              </p>
            </div>

            <SectionNotes sectionId="city-plan" sectionLabel="City Public Safety Plan Alignment" />
          </section>

          <SurveyResultsSection />

          <SurveyCommentsSection />

          <section className="scroll-mt-24 mt-12">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8">
              <h3 className="text-lg font-serif font-bold text-slc-navy mb-2">Overall Strategy Feedback</h3>
              <p className="text-sm text-slate-500 mb-4">Share your overall thoughts, concerns, or suggestions about the strategy document as a whole.</p>
              <SectionNotes sectionId="strategy-overall" sectionLabel="Overall Strategy" />
            </div>
          </section>

          <section className="scroll-mt-24">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">Intended Use</div>
              <p className="text-slate-700 leading-relaxed max-w-2xl mx-auto mb-5">
                This document is a <strong>working draft (Version 0.9)</strong>. It is expected that leadership and the strategy committee will:
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {["Validate what is accurate", "Invalidate what is not", "Identify gaps", "Adjust priorities"].map((item, i) => (
                  <span key={i} className="flex items-center gap-1.5 bg-white border border-amber-200 rounded-full px-3 py-1.5 text-sm font-medium text-amber-800">
                    <ArrowRight className="w-3 h-3" /> {item}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-500 italic">
                That process is a feature of the strategy — not a failure.
              </p>
            </div>
          </section>

        </article>
      </div>

      <Footer />
    </div>
  );
}

export default function Strategy() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem("slcpd_access") === "granted");

  if (!isAuthenticated) {
    return <PasswordGate onUnlock={() => { sessionStorage.setItem("slcpd_access", "granted"); setIsAuthenticated(true); }} />;
  }

  return <StrategyContent />;
}
