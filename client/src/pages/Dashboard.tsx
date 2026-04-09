import { useState, useRef, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Send, BarChart3, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Info, Loader2, MessageSquare, RefreshCw,
  Shield, Activity, Target, ChevronDown, ChevronUp, Lightbulb,
  FileText, Calendar, Filter, Syringe, UserCheck, Lock, Eye, EyeOff,
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, AreaChart, Area, Cell,
} from "recharts";
import { apiRequest } from "@/lib/queryClient";

interface Insight {
  title: string;
  description: string;
  type: "positive" | "negative" | "neutral" | "warning";
  metric?: string | number | Record<string, unknown>;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface WeeklyTrendPoint {
  weekStart: string;
  callsForService: number;
  onView: number;
  propertyCrimes: number;
  violentCrimes: number;
  otherCrimes: number;
  gunsSeized: number;
  stolenVehiclesRecovered: number;
}

interface YearCategoryData {
  year: number;
  callsForService: number;
  onView: number;
  propertyCrimes: number;
  violentCrimes: number;
  otherCrimes: number;
  gunsSeized: number;
  stolenVehiclesRecovered: number;
  totalArrests: number;
  totalDrugSeizures: number;
}

interface DrugTrendPoint {
  month: string;
  cocaine: number;
  fentanyl: number;
  heroin: number;
  methamphetamine: number;
  opium: number;
  other: number;
}

interface ArrestTrendPoint {
  month: string;
  arresteeCount: number;
  jailBookings: number;
  misdemeanorCitations: number;
}

interface SummaryStats {
  callsForService: number;
  onView: number;
  propertyCrimes: number;
  violentCrimes: number;
  otherCrimes: number;
  gunsSeized: number;
  stolenVehiclesRecovered: number;
  totalArrests: number;
  jailBookings: number;
  misdemeanorCitations: number;
  drugSeizureCount: number;
  dateRange: { start: string; end: string };
}

interface CampingData {
  ytdByYear: { year: number; camping: number; panhandling: number }[];
  monthOverMonth: { month: string; camping: number; panhandling: number }[];
  byLocation: { area: string; camping: number; panhandling: number }[];
  bySeverity: { severity: string; count: number }[];
  totalCamping: number;
  totalPanhandling: number;
}

interface PeerCityExample {
  city: string;
  program: string;
  description: string;
}

interface CallToAction {
  number: number;
  title: string;
  urgency: "critical" | "high" | "moderate";
  priorityRationale: string;
  dataEvidence: string;
  strategy: string;
  peerCityExamples: PeerCityExample[];
  implementation: string[];
  successMetric: string;
  detailedReport: string;
}

interface StrategicAnalysisData {
  executiveSummary: string;
  callsToAction: CallToAction[];
}

type DatePreset = "30d" | "90d" | "6m" | "ytd" | "1y" | "all" | "custom";

function getDateRange(preset: DatePreset, customStart?: string, customEnd?: string): { startDate?: string; endDate?: string } {
  if (preset === "all") return {};
  if (preset === "custom") return { startDate: customStart, endDate: customEnd };

  const now = new Date();
  let start: Date;

  switch (preset) {
    case "30d":
      start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case "90d":
      start = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      break;
    case "6m":
      start = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
      break;
    case "ytd":
      start = new Date(now.getFullYear(), 0, 1);
      break;
    case "1y":
      start = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      break;
    default:
      return {};
  }

  return {
    startDate: start.toISOString().split("T")[0],
    endDate: now.toISOString().split("T")[0],
  };
}

const PRESET_LABELS: Record<DatePreset, string> = {
  "30d": "Last 30 Days",
  "90d": "Last 90 Days",
  "6m": "Last 6 Months",
  "ytd": "Year to Date",
  "1y": "Last Year",
  "all": "All Time",
  "custom": "Custom Range",
};

function InsightCard({ insight }: { insight: Insight }) {
  const iconMap = {
    positive: <CheckCircle className="w-5 h-5 text-green-600" />,
    negative: <TrendingDown className="w-5 h-5 text-red-600" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600" />,
    neutral: <Info className="w-5 h-5 text-blue-600" />,
  };
  const bgMap = {
    positive: "bg-green-50 border-green-200",
    negative: "bg-red-50 border-red-200",
    warning: "bg-amber-50 border-amber-200",
    neutral: "bg-blue-50 border-blue-200",
  };

  return (
    <Card className={`${bgMap[insight.type]} border`} data-testid={`card-insight-${insight.type}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">{iconMap[insight.type]}</div>
          <div className="flex-1">
            <h4 className="font-semibold text-slate-900 text-sm">{insight.title}</h4>
            <p className="text-slate-600 text-sm mt-1">{insight.description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({ label, value, change, changeLabel }: { label: string; value: string | number; change?: number; changeLabel?: string }) {
  return (
    <Card className="border-slate-200" data-testid={`stat-${label.toLowerCase().replace(/\s/g, "-")}`}>
      <CardContent className="p-4">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-slc-navy mt-1">{value}</p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${change < 0 ? "text-green-600" : change > 0 ? "text-red-600" : "text-slate-500"}`}>
            {change < 0 ? <TrendingDown className="w-3 h-3" /> : change > 0 ? <TrendingUp className="w-3 h-3" /> : null}
            <span>{change > 0 ? "+" : ""}{change}% {changeLabel || "vs last year"}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function FilterBar({ preset, onPresetChange, customStart, customEnd, onCustomStartChange, onCustomEndChange }: {
  preset: DatePreset;
  onPresetChange: (p: DatePreset) => void;
  customStart: string;
  customEnd: string;
  onCustomStartChange: (v: string) => void;
  onCustomEndChange: (v: string) => void;
}) {
  return (
    <Card className="border-slate-200 mb-6">
      <CardContent className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <Filter className="w-4 h-4" />
            <span>Date Range:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PRESET_LABELS) as DatePreset[]).map((p) => (
              <Button
                key={p}
                variant={preset === p ? "default" : "outline"}
                size="sm"
                onClick={() => onPresetChange(p)}
                className={`text-xs h-8 ${preset === p ? "bg-slc-blue hover:bg-slc-navy" : ""}`}
                data-testid={`filter-${p}`}
              >
                {PRESET_LABELS[p]}
              </Button>
            ))}
          </div>
          {preset === "custom" && (
            <div className="flex items-center gap-2 ml-2">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <Input
                  type="date"
                  value={customStart}
                  onChange={(e) => onCustomStartChange(e.target.value)}
                  className="h-8 text-xs w-36"
                  data-testid="input-custom-start"
                />
              </div>
              <span className="text-slate-400 text-xs">to</span>
              <Input
                type="date"
                value={customEnd}
                onChange={(e) => onCustomEndChange(e.target.value)}
                className="h-8 text-xs w-36"
                data-testid="input-custom-end"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

const urgencyOrder: Record<string, number> = { critical: 0, high: 1, moderate: 2 };

function exportAnalysisAsMarkdown(analysis: StrategicAnalysisData) {
  const urgencyOrder: Record<string, number> = { critical: 0, high: 1, moderate: 2 };
  const sorted = [...analysis.callsToAction].sort((a, b) => (urgencyOrder[a.urgency] ?? 2) - (urgencyOrder[b.urgency] ?? 2));

  let md = `# SLCPD Strategic Calls to Action\n\n`;
  md += `**Generated:** ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}\n\n`;
  md += `## Executive Summary\n\n${analysis.executiveSummary}\n\n`;
  md += `---\n\n`;

  sorted.forEach((cta, i) => {
    md += `## ${i + 1}. ${cta.title}\n\n`;
    md += `**Urgency:** ${cta.urgency.toUpperCase()}\n\n`;
    md += `**Priority Rationale:** ${cta.priorityRationale}\n\n`;
    md += `**Data Evidence:** ${cta.dataEvidence}\n\n`;
    md += `**Strategy:** ${cta.strategy}\n\n`;
    if (cta.peerCityExamples?.length) {
      md += `### Peer City Examples\n\n`;
      cta.peerCityExamples.forEach(ex => {
        md += `- **${ex.city} — ${ex.program}:** ${ex.description}\n`;
      });
      md += `\n`;
    }
    if (cta.implementation?.length) {
      md += `### Implementation Steps\n\n`;
      cta.implementation.forEach((step, j) => {
        md += `${j + 1}. ${step}\n`;
      });
      md += `\n`;
    }
    md += `**Success Metric:** ${cta.successMetric}\n\n`;
    if (cta.detailedReport) {
      md += `### Detailed Report\n\n${cta.detailedReport}\n\n`;
    }
    md += `---\n\n`;
  });

  const blob = new Blob([md], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `SLCPD_Strategic_Analysis_${new Date().toISOString().split("T")[0]}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

function StrategicAnalysisSection({ analysis, isLoading, isError, onRefresh }: { analysis?: StrategicAnalysisData; isLoading: boolean; isError?: boolean; onRefresh: () => void }) {
  const [sectionOpen, setSectionOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [detailItems, setDetailItems] = useState<Set<number>>(new Set());

  const toggleItem = (num: number) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  };

  const toggleDetail = (num: number) => {
    setDetailItems(prev => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  };

  const expandAll = () => {
    if (analysis) {
      setExpandedItems(new Set(analysis.callsToAction.map(c => c.number)));
    }
  };

  const collapseAll = () => { setExpandedItems(new Set()); setDetailItems(new Set()); };

  const sortedCTAs = analysis?.callsToAction
    ? [...analysis.callsToAction].sort((a, b) => (urgencyOrder[a.urgency] ?? 2) - (urgencyOrder[b.urgency] ?? 2))
    : [];

  if (isLoading) {
    return (
      <Card className="border-slc-navy/20 bg-gradient-to-br from-slate-50 to-blue-50/30">
        <CardContent className="p-8 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-slc-blue" />
          <div className="text-center">
            <p className="font-medium">Generating Strategic Analysis...</p>
            <p className="text-sm text-slate-400 mt-1">Analyzing data, reviewing peer city strategies, and building recommendations</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <div>
              <p className="font-medium text-red-800">Unable to generate strategic analysis</p>
              <p className="text-sm text-red-600">The AI service may be temporarily unavailable. Please try again.</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onRefresh} className="border-red-300 text-red-700 hover:bg-red-100">
            <RefreshCw className="w-3 h-3 mr-1" /> Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!analysis || !analysis.callsToAction?.length) {
    if (!isLoading && !isError) {
      return (
        <Card className="border-slc-navy/20 bg-gradient-to-r from-slc-navy to-[#174A5D]">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-slc-gold" />
              <div>
                <p className="font-medium text-white">Strategic Calls to Action</p>
                <p className="text-sm text-white/60">Generate AI-powered strategic recommendations based on current data</p>
              </div>
            </div>
            <Button onClick={onRefresh} className="bg-slc-gold text-slc-navy hover:bg-yellow-400 font-semibold" data-testid="button-generate-analysis">
              <Target className="w-4 h-4 mr-2" /> Generate Analysis
            </Button>
          </CardContent>
        </Card>
      );
    }
    return null;
  }

  const urgencyConfig = {
    critical: { bg: "bg-red-100", text: "text-red-800", border: "border-red-300", badge: "bg-red-600 text-white", label: "CRITICAL" },
    high: { bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-300", badge: "bg-amber-500 text-white", label: "HIGH" },
    moderate: { bg: "bg-blue-50", text: "text-blue-800", border: "border-blue-300", badge: "bg-blue-500 text-white", label: "MODERATE" },
  };

  return (
    <div data-testid="strategic-analysis-section">
      <button
        onClick={() => setSectionOpen(!sectionOpen)}
        className="w-full group"
        data-testid="button-toggle-strategic-section"
      >
        <Card className={`border-slc-navy/20 bg-gradient-to-r from-slc-navy to-[#174A5D] transition-all ${sectionOpen ? 'rounded-b-none' : 'hover:shadow-lg'}`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-slc-gold" />
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-bold text-white">Strategic Calls to Action</h2>
                  <p className="text-white/60 text-xs">AI-powered analysis with {analysis.callsToAction.length} recommendations based on current data</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white/50 text-xs hidden sm:block">{sectionOpen ? 'Click to collapse' : 'Click to expand'}</span>
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  {sectionOpen ? <ChevronUp className="w-5 h-5 text-white" /> : <ChevronDown className="w-5 h-5 text-white" />}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </button>

      {sectionOpen && (
        <div className="border border-t-0 border-slc-navy/20 rounded-b-xl bg-white p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={expandedItems.size > 0 ? collapseAll : expandAll} data-testid="button-toggle-all-actions">
                {expandedItems.size > 0 ? <><ChevronUp className="w-3 h-3 mr-1" /> Collapse All</> : <><ChevronDown className="w-3 h-3 mr-1" /> Expand All</>}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => exportAnalysisAsMarkdown(analysis)} data-testid="button-download-analysis">
                <FileText className="w-3 h-3 mr-1" /> Download Report
              </Button>
              <Button variant="ghost" size="sm" onClick={onRefresh} data-testid="button-refresh-analysis">
                <RefreshCw className="w-3 h-3 mr-1" /> Refresh
              </Button>
            </div>
          </div>

          <Card className="border-slc-navy/10 bg-gradient-to-r from-slate-50 to-blue-50/50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-slc-gold mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-slc-navy mb-1">Executive Summary</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{analysis.executiveSummary}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {sortedCTAs.map((cta, sortedIndex) => {
              const config = urgencyConfig[cta.urgency] || urgencyConfig.moderate;
              const displayNumber = sortedIndex + 1;
              const isExpanded = expandedItems.has(cta.number);
              const isDetailOpen = detailItems.has(cta.number);

              return (
                <Card key={cta.number} className={`border ${config.border} transition-all`} data-testid={`cta-card-${cta.number}`}>
                  <button
                    onClick={() => toggleItem(cta.number)}
                    className="w-full text-left p-4 flex items-start gap-3 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${cta.urgency === 'critical' ? 'bg-red-600' : cta.urgency === 'high' ? 'bg-amber-500' : 'bg-slc-navy'}`}>
                      <span className="text-white text-sm font-bold">{displayNumber}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-slc-navy text-sm">{cta.title}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${config.badge}`}>
                          {config.label}
                        </span>
                      </div>
                      {!isExpanded && (
                        <p className="text-slate-500 text-xs mt-1 line-clamp-2">{cta.strategy}</p>
                      )}
                    </div>
                    <div className="shrink-0 mt-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-0 ml-11 space-y-4">
                      <div className={`${config.bg} rounded-lg p-3 border ${config.border}`}>
                        <h5 className="text-xs font-bold uppercase tracking-wide mb-1 flex items-center gap-1.5" style={{color: 'inherit'}}>
                          <AlertTriangle className="w-3.5 h-3.5" /> Why This Priority Level
                        </h5>
                        <p className={`text-sm leading-relaxed ${config.text}`}>{cta.priorityRationale}</p>
                      </div>

                      <div>
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Data Evidence</h5>
                        <p className="text-sm text-slate-700 leading-relaxed">{cta.dataEvidence}</p>
                      </div>

                      <div>
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Strategy</h5>
                        <p className="text-sm text-slate-700 leading-relaxed">{cta.strategy}</p>
                      </div>

                      {cta.peerCityExamples && cta.peerCityExamples.length > 0 && (
                        <div>
                          <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Peer City Examples</h5>
                          <div className="space-y-2">
                            {cta.peerCityExamples.map((peer, i) => (
                              <div key={i} className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                                <div className="mb-1">
                                  <span className="text-sm font-semibold text-slc-navy">{peer.city}</span>
                                  {peer.program && <span className="text-xs text-slc-blue ml-2 font-medium">— {peer.program}</span>}
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">{peer.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Implementation Steps</h5>
                        <ul className="space-y-1.5">
                          {cta.implementation.map((step, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <CheckCircle className="w-4 h-4 text-slc-blue shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={`${config.bg} rounded-lg p-3`}>
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Success Metric</h5>
                        <p className={`text-sm font-medium ${config.text}`}>{cta.successMetric}</p>
                      </div>

                      {cta.detailedReport && (
                        <div className="border-t border-slate-200 pt-3">
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleDetail(cta.number); }}
                            className="flex items-center gap-2 text-slc-blue hover:text-slc-navy transition-colors text-sm font-medium"
                            data-testid={`button-detail-${cta.number}`}
                          >
                            <FileText className="w-4 h-4" />
                            {isDetailOpen ? 'Hide Detailed Briefing' : 'View Detailed Briefing'}
                            {isDetailOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>

                          {isDetailOpen && (
                            <div className="mt-3 bg-white border border-slate-200 rounded-lg shadow-inner overflow-hidden">
                              <div className="bg-slc-navy/5 border-b border-slate-200 px-6 py-3">
                                <h3 className="text-sm font-bold text-slc-navy flex items-center gap-2">
                                  <FileText className="w-4 h-4" />
                                  Detailed Briefing: {cta.title}
                                </h3>
                              </div>
                              <div className="px-6 py-5">
                                <div className="max-w-none text-slate-700 leading-relaxed">
                                  {cta.detailedReport.split('\n').map((line, i) => {
                                    const trimmed = line.trim();
                                    if (trimmed.startsWith('## ')) return (
                                      <h3 key={i} className="text-base font-bold text-slc-navy mt-6 mb-2 pb-1 border-b border-slate-200 first:mt-0">{trimmed.replace('## ', '')}</h3>
                                    );
                                    if (trimmed.startsWith('### ')) return (
                                      <h4 key={i} className="text-sm font-bold text-slc-navy mt-4 mb-1">{trimmed.replace('### ', '')}</h4>
                                    );
                                    if (trimmed.startsWith('- **')) {
                                      const match = trimmed.match(/^- \*\*(.+?)\*\*:?\s*(.*)/);
                                      if (match) return (
                                        <div key={i} className="flex items-start gap-2 ml-2 mb-1.5">
                                          <span className="text-slc-blue mt-1.5 shrink-0">•</span>
                                          <p className="text-sm"><span className="font-semibold text-slc-navy">{match[1]}:</span> {match[2]}</p>
                                        </div>
                                      );
                                    }
                                    if (trimmed.startsWith('- ')) return (
                                      <div key={i} className="flex items-start gap-2 ml-2 mb-1.5">
                                        <span className="text-slc-blue mt-1.5 shrink-0">•</span>
                                        <p className="text-sm">{trimmed.replace(/^- /, '')}</p>
                                      </div>
                                    );
                                    if (trimmed.startsWith('**') && trimmed.endsWith('**')) return (
                                      <p key={i} className="font-semibold text-slc-navy mt-3 mb-1">{trimmed.replace(/\*\*/g, '')}</p>
                                    );
                                    if (trimmed === '') return <div key={i} className="h-2" />;
                                    const rendered = trimmed.replace(/\*\*(.+?)\*\*/g, '<strong class="text-slc-navy">$1</strong>');
                                    return <p key={i} className="text-sm mb-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: rendered }} />;
                                  })}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function OverviewTab({ trends, summary, yearComparison, strategicAnalysis, analysisLoading, analysisError, onRefreshAnalysis }: {
  trends: WeeklyTrendPoint[];
  summary: SummaryStats;
  yearComparison: YearCategoryData[];
  strategicAnalysis?: StrategicAnalysisData;
  analysisLoading: boolean;
  analysisError: boolean;
  onRefreshAnalysis: () => void;
}) {
  const recentTrends = trends.slice(-12);

  const cfsOnViewData = recentTrends.map(t => ({
    week: t.weekStart,
    "Calls for Service": t.callsForService,
    "On View": t.onView,
  }));

  const crimeData = recentTrends.map(t => ({
    week: t.weekStart,
    "Property": t.propertyCrimes,
    "Violent": t.violentCrimes,
    "Other": t.otherCrimes,
  }));

  const yearData = yearComparison.map(y => ({
    year: y.year.toString(),
    "Calls for Service": y.callsForService,
    "Property Crimes": y.propertyCrimes,
    "Violent Crimes": y.violentCrimes,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Calls for Service" value={summary.callsForService.toLocaleString()} />
        <StatCard label="Property Crimes" value={summary.propertyCrimes.toLocaleString()} />
        <StatCard label="Violent Crimes" value={summary.violentCrimes.toLocaleString()} />
        <StatCard label="Guns Seized" value={summary.gunsSeized.toLocaleString()} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="On View" value={summary.onView.toLocaleString()} />
        <StatCard label="Total Arrests" value={summary.totalArrests.toLocaleString()} />
        <StatCard label="Stolen Vehicles" value={summary.stolenVehiclesRecovered.toLocaleString()} />
        <StatCard label="Drug Seizures (g)" value={Math.round(summary.drugSeizureCount).toLocaleString()} />
      </div>

      <StrategicAnalysisSection analysis={strategicAnalysis} isLoading={analysisLoading} isError={analysisError} onRefresh={onRefreshAnalysis} />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
              <Activity className="w-4 h-4" /> Calls for Service & On View — Weekly Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={cfsOnViewData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="Calls for Service" stroke="#009CD1" fill="#009CD1" fillOpacity={0.15} strokeWidth={2} />
                <Area type="monotone" dataKey="On View" stroke="#005695" fill="#005695" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
              <Shield className="w-4 h-4" /> Index Crimes — Weekly Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={crimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Property" fill="#F2A900" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Violent" fill="#dc2626" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Other" fill="#6366f1" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> Year-over-Year Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={yearData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Calls for Service" fill="#009CD1" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Property Crimes" fill="#F2A900" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Violent Crimes" fill="#dc2626" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function ArrestsTab({ arrestTrends }: { arrestTrends: ArrestTrendPoint[] }) {
  const chartData = arrestTrends.map(a => ({
    month: a.month,
    "Arrestees": a.arresteeCount,
    "Jail Bookings": a.jailBookings,
    "Misd. Citations": a.misdemeanorCitations,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Arrestees" value={arrestTrends.reduce((s, a) => s + a.arresteeCount, 0).toLocaleString()} />
        <StatCard label="Jail Bookings" value={arrestTrends.reduce((s, a) => s + a.jailBookings, 0).toLocaleString()} />
        <StatCard label="Misd. Citations" value={arrestTrends.reduce((s, a) => s + a.misdemeanorCitations, 0).toLocaleString()} />
      </div>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
            <UserCheck className="w-4 h-4" /> Arrest Activity — Monthly Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="Arrestees" stroke="#005695" fill="#005695" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="Jail Bookings" stroke="#009CD1" fill="#009CD1" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="Misd. Citations" stroke="#F2A900" fill="#F2A900" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy">
            Arrest Breakdown — Stacked Bars
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Jail Bookings" stackId="a" fill="#005695" />
              <Bar dataKey="Misd. Citations" stackId="a" fill="#F2A900" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function DrugsTab({ drugTrends }: { drugTrends: DrugTrendPoint[] }) {
  const chartData = drugTrends.map(d => ({
    month: d.month,
    "Fentanyl": d.fentanyl,
    "Methamphetamine": d.methamphetamine,
    "Cocaine": d.cocaine,
    "Heroin": d.heroin,
    "Other": d.other,
  }));

  const totals = drugTrends.reduce(
    (acc, d) => ({
      fentanyl: acc.fentanyl + d.fentanyl,
      meth: acc.meth + d.methamphetamine,
      cocaine: acc.cocaine + d.cocaine,
      heroin: acc.heroin + d.heroin,
      other: acc.other + d.other,
    }),
    { fentanyl: 0, meth: 0, cocaine: 0, heroin: 0, other: 0 }
  );

  const formatWeight = (g: number) => {
    if (g >= 1000) return `${(g / 1000).toFixed(1)} kg`;
    return `${g.toFixed(1)} g`;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Fentanyl" value={formatWeight(totals.fentanyl)} />
        <StatCard label="Methamphetamine" value={formatWeight(totals.meth)} />
        <StatCard label="Cocaine" value={formatWeight(totals.cocaine)} />
        <StatCard label="Heroin" value={formatWeight(totals.heroin)} />
        <StatCard label="Other Drugs" value={formatWeight(totals.other)} />
      </div>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
            <Syringe className="w-4 h-4" /> Drug Seizures by Type — Monthly Trend (grams)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="Fentanyl" stroke="#dc2626" fill="#dc2626" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="Methamphetamine" stroke="#F2A900" fill="#F2A900" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="Cocaine" stroke="#009CD1" fill="#009CD1" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="Heroin" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="Other" stroke="#64748b" fill="#64748b" fillOpacity={0.05} strokeWidth={1} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy">
            Fentanyl vs Methamphetamine — Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Fentanyl" fill="#dc2626" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Methamphetamine" fill="#F2A900" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function CampingTab({ campingData }: { campingData: CampingData }) {
  const COLORS = ["#005695", "#009CD1", "#174A5D", "#F2A900", "#6B7280", "#059669"];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider" data-testid="text-total-camping-label">Total Camping Charges</p>
            <p className="text-2xl font-bold text-slc-navy" data-testid="text-total-camping">{campingData.totalCamping.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider" data-testid="text-total-panhandling-label">Total Panhandling</p>
            <p className="text-2xl font-bold text-[#F2A900]" data-testid="text-total-panhandling">{campingData.totalPanhandling.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Charges</p>
            <p className="text-2xl font-bold text-slate-800">{(campingData.totalCamping + campingData.totalPanhandling).toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Location Areas</p>
            <p className="text-2xl font-bold text-slate-800">{campingData.byLocation.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy">
              Camping Charges by Year
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={campingData.ytdByYear}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="camping" fill="#005695" radius={[3, 3, 0, 0]} name="Camping Charges" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy">
              Panhandling Charges by Year
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={campingData.ytdByYear}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="panhandling" fill="#F2A900" radius={[3, 3, 0, 0]} name="Panhandling Charges" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy">
            Monthly Camping & Panhandling Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={campingData.monthOverMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="camping" stroke="#005695" fill="#005695" fillOpacity={0.15} strokeWidth={2} name="Camping" />
              <Area type="monotone" dataKey="panhandling" stroke="#F2A900" fill="#F2A900" fillOpacity={0.15} strokeWidth={2} name="Panhandling" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy">
              Charges by Location Area
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={campingData.byLocation} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="area" type="category" tick={{ fontSize: 10 }} width={160} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="camping" fill="#005695" radius={[0, 3, 3, 0]} name="Camping" stackId="a" />
                <Bar dataKey="panhandling" fill="#F2A900" radius={[0, 3, 3, 0]} name="Panhandling" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy">
              Charges by Severity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={campingData.bySeverity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="severity" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" name="Charges" radius={[3, 3, 0, 0]}>
                  {campingData.bySeverity.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
        <p className="text-xs text-slate-500">
          <strong>Notes:</strong> Data sourced from SLCPD camping/panhandling charge records (2022-present).
          Does not include data currently in process. All figures do not include warrants or warnings.
          Camping data includes charges for Utah statutes: 11.12.080, 14.28.060, 15.08.080, 17.08.070, or 10.36.080.
          Panhandling data includes charges for Utah statute 41.6A.1009.
        </p>
      </div>
    </div>
  );
}

function ChatPanel({ dateRange }: { dateRange: { startDate?: string; endDate?: string } }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef(`session-${Date.now()}`);

  useEffect(() => {
    if (messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await apiRequest("POST", "/api/dashboard/chat", {
        messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        sessionId: sessionId.current,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    sessionId.current = `session-${Date.now()}`;
  };

  const suggestedQuestions = [
    "What are the biggest trends in the data?",
    "How do drug seizures compare year over year?",
    "Tell me about the camping charge trends",
    "What's driving the call volume changes?",
    "Compare arrest trends across years",
  ];

  return (
    <Card className="border-slate-200 flex flex-col h-[600px]">
      <CardHeader className="pb-2 border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> AI Data Analyst
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={clearChat} data-testid="button-clear-chat">
            <RefreshCw className="w-3 h-3 mr-1" /> Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 text-sm mb-4">Ask me anything about the SLCPD data — trends, comparisons, concerns, or recommendations.</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => { setInput(q); }}
                    className="text-xs bg-slate-100 hover:bg-slc-blue/10 text-slate-600 hover:text-slc-blue px-3 py-1.5 rounded-full transition-colors"
                    data-testid={`button-suggestion-${i}`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-lg px-4 py-2.5 text-sm ${
                msg.role === "user"
                  ? "bg-slc-blue text-white"
                  : "bg-slate-100 text-slate-800"
              }`} data-testid={`chat-message-${msg.role}-${i}`}>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 rounded-lg px-4 py-2.5 text-sm text-slate-500 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" /> Analyzing data...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-slate-100 p-3 shrink-0">
          <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the data..."
              className="flex-1"
              disabled={isLoading}
              data-testid="input-chat-message"
            />
            <Button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-slc-blue hover:bg-slc-navy shrink-0"
              data-testid="button-send-chat"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

const DASHBOARD_PASSWORD = "SLCPD2026";

function DashboardPasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === DASHBOARD_PASSWORD) {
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
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-dashboard-locked">
            Leadership Dashboard
          </h1>
          <p className="text-slate-500 mb-8">
            This dashboard contains SLCPD operational data and analytics. Enter the access code to continue.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative grow">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter access code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 text-lg pr-12 ${error ? "border-red-400 ring-2 ring-red-100" : ""}`}
                data-testid="input-dashboard-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                data-testid="button-toggle-dashboard-password"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-dashboard-unlock">
              Access
            </Button>
          </form>
          {error && (
            <p className="text-red-500 text-sm mt-3 font-medium" data-testid="text-dashboard-password-error">Incorrect access code. Please try again.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem("slcpd_access") === "granted");
  const [preset, setPreset] = useState<DatePreset>("90d");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const dateRange = useMemo(() => getDateRange(preset, customStart, customEnd), [preset, customStart, customEnd]);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (dateRange.startDate) params.set("startDate", dateRange.startDate);
    if (dateRange.endDate) params.set("endDate", dateRange.endDate);
    return params.toString();
  }, [dateRange]);

  const { data: allTimeSummary } = useQuery<SummaryStats>({
    queryKey: ["/api/dashboard/summary", "all-time"],
    queryFn: async () => {
      const res = await fetch("/api/dashboard/summary");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const { data: trends } = useQuery<WeeklyTrendPoint[]>({
    queryKey: ["/api/dashboard/trends", queryParams],
    queryFn: async () => {
      const res = await fetch(`/api/dashboard/trends${queryParams ? `?${queryParams}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const { data: summary } = useQuery<SummaryStats>({
    queryKey: ["/api/dashboard/summary", queryParams],
    queryFn: async () => {
      const res = await fetch(`/api/dashboard/summary${queryParams ? `?${queryParams}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const { data: yearComparison } = useQuery<YearCategoryData[]>({
    queryKey: ["/api/dashboard/year-comparison"],
    enabled: isAuthenticated,
  });

  const { data: drugTrends } = useQuery<DrugTrendPoint[]>({
    queryKey: ["/api/dashboard/drugs", queryParams],
    queryFn: async () => {
      const res = await fetch(`/api/dashboard/drugs${queryParams ? `?${queryParams}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const { data: arrestTrends } = useQuery<ArrestTrendPoint[]>({
    queryKey: ["/api/dashboard/arrests", queryParams],
    queryFn: async () => {
      const res = await fetch(`/api/dashboard/arrests${queryParams ? `?${queryParams}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const { data: campingData } = useQuery<CampingData>({
    queryKey: ["/api/dashboard/camping", dateRange.startDate, dateRange.endDate],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (dateRange.startDate) params.set("startDate", dateRange.startDate);
      if (dateRange.endDate) params.set("endDate", dateRange.endDate);
      const qs = params.toString();
      const res = await fetch(`/api/dashboard/camping${qs ? `?${qs}` : ""}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: isAuthenticated,
  });

  const insightsForceRefreshRef = useRef(false);
  const [insightsRefreshKey, setInsightsRefreshKey] = useState(0);
  const { data: insights, isLoading: insightsLoading } = useQuery<Insight[]>({
    queryKey: ["/api/dashboard/insights", dateRange.startDate, dateRange.endDate, insightsRefreshKey],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (insightsForceRefreshRef.current) {
        params.set("refresh", "true");
        insightsForceRefreshRef.current = false;
      }
      if (dateRange.startDate) params.set("startDate", dateRange.startDate);
      if (dateRange.endDate) params.set("endDate", dateRange.endDate);
      const qs = params.toString();
      const res = await fetch(`/api/dashboard/insights${qs ? `?${qs}` : ""}`);
      if (!res.ok) {
        if (res.status === 404) return null;
        throw new Error("Failed to fetch");
      }
      return res.json();
    },
    staleTime: Infinity,
    retry: 1,
  });
  const generateInsights = () => {
    insightsForceRefreshRef.current = true;
    setInsightsRefreshKey(k => k + 1);
  };

  const analysisForceRefreshRef = useRef(false);
  const [analysisRefreshKey, setAnalysisRefreshKey] = useState(0);
  const { data: strategicAnalysis, isLoading: analysisLoading, isError: analysisError } = useQuery<StrategicAnalysisData>({
    queryKey: ["/api/dashboard/strategic-analysis", dateRange.startDate, dateRange.endDate, analysisRefreshKey],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (analysisForceRefreshRef.current) {
        params.set("refresh", "true");
        analysisForceRefreshRef.current = false;
      }
      if (dateRange.startDate) params.set("startDate", dateRange.startDate);
      if (dateRange.endDate) params.set("endDate", dateRange.endDate);
      const qs = params.toString();
      const res = await fetch(`/api/dashboard/strategic-analysis${qs ? `?${qs}` : ""}`);
      if (!res.ok) {
        if (res.status === 404) return null;
        throw new Error("Failed to fetch");
      }
      return res.json();
    },
    staleTime: Infinity,
    retry: 1,
  });
  const generateAnalysis = () => {
    analysisForceRefreshRef.current = true;
    setAnalysisRefreshKey(k => k + 1);
  };

  if (!isAuthenticated) {
    return <DashboardPasswordGate onUnlock={() => { sessionStorage.setItem("slcpd_access", "granted"); setIsAuthenticated(true); }} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-slc-navy rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slc-navy" data-testid="text-dashboard-title">SLCPD Leadership Dashboard</h1>
              <p className="text-sm text-slate-500">
                {summary ? `Data: ${summary.dateRange.start} — ${summary.dateRange.end}` : "Loading data..."}
              </p>
            </div>
          </div>
        </div>

        <FilterBar
          preset={preset}
          onPresetChange={setPreset}
          customStart={customStart}
          customEnd={customEnd}
          onCustomStartChange={setCustomStart}
          onCustomEndChange={setCustomEnd}
        />

        {allTimeSummary && (
          <div className="flex items-center gap-2 mb-4 text-xs text-slate-500" data-testid="text-data-availability">
            <Calendar className="w-3.5 h-3.5" />
            <span>Available data: <strong className="text-slate-700">{allTimeSummary.dateRange.start} — {allTimeSummary.dateRange.end}</strong></span>
            {summary && (summary.dateRange.start !== allTimeSummary.dateRange.start || summary.dateRange.end !== allTimeSummary.dateRange.end) && (
              <span className="text-slate-400">|</span>
            )}
            {summary && (summary.dateRange.start !== allTimeSummary.dateRange.start || summary.dateRange.end !== allTimeSummary.dateRange.end) && (
              <span>Currently viewing: <strong className="text-slc-blue">{summary.dateRange.start} — {summary.dateRange.end}</strong></span>
            )}
          </div>
        )}

        {!insights && !insightsLoading && (
          <div className="mb-8">
            <Card className="border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/30">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-slc-blue" />
                  <div>
                    <p className="font-medium text-slc-navy">AI-Generated Insights</p>
                    <p className="text-sm text-slate-500">Generate data-driven insights using AI analysis of your current data</p>
                  </div>
                </div>
                <Button onClick={generateInsights} className="bg-slc-blue hover:bg-slc-navy" data-testid="button-generate-insights">
                  <Lightbulb className="w-4 h-4 mr-2" /> Generate Insights
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {insights && insights.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-slc-navy flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> AI-Generated Insights
              </h2>
              <Button variant="ghost" size="sm" onClick={generateInsights} data-testid="button-refresh-insights">
                <RefreshCw className="w-3 h-3 mr-1" /> Refresh
              </Button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {insights.map((insight, i) => (
                <InsightCard key={i} insight={insight} />
              ))}
            </div>
          </div>
        )}

        {insightsLoading && (
          <div className="mb-8 p-6 bg-white border border-slate-200 rounded-lg flex items-center justify-center gap-2 text-slate-500">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating AI insights from your data...</span>
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr,380px] gap-6">
          <div>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="mb-4 bg-white border border-slate-200">
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="arrests" data-testid="tab-arrests">Arrests</TabsTrigger>
                <TabsTrigger value="drugs" data-testid="tab-drugs">Drugs</TabsTrigger>
                <TabsTrigger value="camping" data-testid="tab-camping">Camping</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                {trends && summary && yearComparison && (
                  <OverviewTab
                    trends={trends}
                    summary={summary}
                    yearComparison={yearComparison}
                    strategicAnalysis={strategicAnalysis}
                    analysisLoading={analysisLoading}
                    analysisError={analysisError}
                    onRefreshAnalysis={generateAnalysis}
                  />
                )}
              </TabsContent>

              <TabsContent value="arrests">
                {arrestTrends && <ArrestsTab arrestTrends={arrestTrends} />}
              </TabsContent>

              <TabsContent value="drugs">
                {drugTrends && <DrugsTab drugTrends={drugTrends} />}
              </TabsContent>

              <TabsContent value="camping">
                {campingData && <CampingTab campingData={campingData} />}
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:sticky lg:top-4 lg:self-start">
            <ChatPanel dateRange={dateRange} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
