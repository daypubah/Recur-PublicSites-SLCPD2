import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Send, BarChart3, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Info, Loader2, MessageSquare, RefreshCw,
  Shield, MapPin, Activity, Target, ChevronDown, ChevronUp, Lightbulb,
  FileText,
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, AreaChart, Area,
} from "recharts";
import { apiRequest } from "@/lib/queryClient";


interface Insight {
  title: string;
  description: string;
  type: "positive" | "negative" | "neutral" | "warning";
  metric?: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface WeeklyAreaData {
  area: string;
  weeks: string[];
  callsForService: number[];
  onView: number[];
  propertyOffenses: number[];
  violentOffenses: number[];
  gunsSeized: number[];
  stolenVehiclesRecovered: number[];
}

interface CallsComparison {
  area: string;
  dateRange: string;
  yearlyData: { year: number; calls: number }[];
  currentYear: number;
  diffFromLastYear: number;
  pctChangeFromLastYear: number;
  diffFrom3YRAvg: number;
  pctChangeFrom3YRAvg: number;
  topCallTypes: { type: string; thisYear: number; lastYear: number; diff: number; pctChange: number }[];
  topAddresses: { address: string; thisYear: number; lastYear: number; diff: number; pctChange: number }[];
}

interface CampingData {
  ytdByYear: { year: number; camping: number; panhandling: number }[];
  monthOverMonth: { month: string; camping: number; panhandling: number }[];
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
            {insight.metric && (
              <span className="inline-block mt-2 text-xs font-bold bg-white/60 px-2 py-1 rounded">{insight.metric}</span>
            )}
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

const urgencyOrder: Record<string, number> = { critical: 0, high: 1, moderate: 2 };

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

  if (!analysis || !analysis.callsToAction?.length) return null;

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
            <Button variant="ghost" size="sm" onClick={onRefresh} data-testid="button-refresh-analysis">
              <RefreshCw className="w-3 h-3 mr-1" /> Refresh
            </Button>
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

function OverviewTab({ weeklyStats, callsComparison, strategicAnalysis, analysisLoading, analysisError, onRefreshAnalysis }: { weeklyStats: WeeklyAreaData[]; callsComparison: CallsComparison[]; strategicAnalysis?: StrategicAnalysisData; analysisLoading: boolean; analysisError: boolean; onRefreshAnalysis: () => void }) {
  const citywide = weeklyStats.find(s => s.area === "Citywide");
  const citywideComp = callsComparison.find(c => c.area === "Citywide");

  if (!citywide || !citywideComp) return null;

  const last8Weeks = citywide.weeks.slice(1, 9).map((week, i) => ({
    week: week,
    "Calls for Service": citywide.callsForService[i + 1],
    "On View": citywide.onView[i + 1],
  }));

  const crimeByWeek = citywide.weeks.slice(1, 9).map((week, i) => ({
    week,
    "Property": citywide.propertyOffenses[i + 1],
    "Violent": citywide.violentOffenses[i + 1],
  }));

  const areaComparison = callsComparison.map(c => ({
    area: c.area,
    "2026": c.currentYear,
    "Change %": c.pctChangeFromLastYear,
  }));

  const totalCFS = citywide.callsForService.slice(1, 9).reduce((a, b) => a + b, 0);
  const totalProperty = citywide.propertyOffenses.slice(1, 9).reduce((a, b) => a + b, 0);
  const totalViolent = citywide.violentOffenses.slice(1, 9).reduce((a, b) => a + b, 0);
  const totalGuns = citywide.gunsSeized.reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Calls for Service" value={totalCFS.toLocaleString()} change={citywideComp.pctChangeFromLastYear} changeLabel="7-day vs LY" />
        <StatCard label="Property Crimes" value={totalProperty.toLocaleString()} />
        <StatCard label="Violent Crimes" value={totalViolent.toLocaleString()} />
        <StatCard label="Guns Seized" value={totalGuns} />
      </div>

      <StrategicAnalysisSection analysis={strategicAnalysis} isLoading={analysisLoading} isError={analysisError} onRefresh={onRefreshAnalysis} />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
              <Activity className="w-4 h-4" /> Calls for Service & On View — 8 Week Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={last8Weeks}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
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
              <Shield className="w-4 h-4" /> Index Crimes — 8 Week Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={crimeByWeek}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Property" fill="#F2A900" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Violent" fill="#dc2626" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slc-navy flex items-center gap-2">
            <MapPin className="w-4 h-4" /> 7-Day Calls by Area — Year-over-Year
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={areaComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="area" width={120} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="2026" fill="#009CD1" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function AreaDetailTab({ weeklyStats, callsComparison }: { weeklyStats: WeeklyAreaData[]; callsComparison: CallsComparison[] }) {
  const [selectedArea, setSelectedArea] = useState("Citywide");
  const areas = weeklyStats.map(s => s.area);
  const areaData = weeklyStats.find(s => s.area === selectedArea);
  const areaComp = callsComparison.find(c => c.area === selectedArea);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {areas.map(area => (
          <Button
            key={area}
            variant={selectedArea === area ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedArea(area)}
            className={selectedArea === area ? "bg-slc-blue hover:bg-slc-navy" : ""}
            data-testid={`button-area-${area.toLowerCase().replace(/\s/g, "-")}`}
          >
            {area}
          </Button>
        ))}
      </div>

      {areaData && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slc-navy">
                {selectedArea} — Weekly Calls for Service
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={areaData.weeks.slice(1, 9).map((w, i) => ({
                  week: w,
                  CFS: areaData.callsForService[i + 1],
                  OnView: areaData.onView[i + 1],
                }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="CFS" stroke="#009CD1" strokeWidth={2} dot={{ r: 3 }} name="Calls for Service" />
                  <Line type="monotone" dataKey="OnView" stroke="#005695" strokeWidth={2} dot={{ r: 3 }} name="On View" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slc-navy">
                {selectedArea} — Index Crimes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={areaData.weeks.slice(1, 9).map((w, i) => ({
                  week: w,
                  Property: areaData.propertyOffenses[i + 1],
                  Violent: areaData.violentOffenses[i + 1],
                }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Property" fill="#F2A900" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Violent" fill="#dc2626" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {areaComp && (
        <>
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slc-navy">
                {selectedArea} — Historical 7-Day Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={areaComp.yearlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="calls" fill="#009CD1" radius={[3, 3, 0, 0]} name="Calls for Service" />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-3 flex gap-4 text-sm">
                <span className={`font-medium ${areaComp.diffFromLastYear < 0 ? "text-green-600" : "text-red-600"}`}>
                  {areaComp.diffFromLastYear > 0 ? "+" : ""}{areaComp.diffFromLastYear} vs last year ({areaComp.pctChangeFromLastYear}%)
                </span>
                <span className={`font-medium ${areaComp.diffFrom3YRAvg < 0 ? "text-green-600" : "text-red-600"}`}>
                  {areaComp.diffFrom3YRAvg > 0 ? "+" : ""}{areaComp.diffFrom3YRAvg} vs 3yr avg ({areaComp.pctChangeFrom3YRAvg}%)
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-slc-navy">Top 5 Call Types (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {areaComp.topCallTypes.map((ct, i) => (
                    <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-slate-100 last:border-0">
                      <span className="text-slate-700 font-medium">{ct.type}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slc-navy">{ct.thisYear}</span>
                        <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${ct.diff < 0 ? "bg-green-100 text-green-700" : ct.diff > 0 ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-500"}`}>
                          {ct.diff > 0 ? "+" : ""}{ct.diff}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-slc-navy">Top 5 Addresses (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {areaComp.topAddresses.map((addr, i) => (
                    <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-slate-100 last:border-0">
                      <span className="text-slate-700 font-medium truncate mr-2">{addr.address}</span>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-bold text-slc-navy">{addr.thisYear}</span>
                        <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${addr.diff < 0 ? "bg-green-100 text-green-700" : addr.diff > 0 ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-500"}`}>
                          {addr.diff > 0 ? "+" : ""}{addr.diff}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

function CampingTab({ campingData }: { campingData: CampingData }) {
  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-slc-navy">
              Camping Charges — YTD by Year (through March 1)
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
              Panhandling Charges — YTD by Year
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
            DSI Camping Charges — Month over Month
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

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
        <p className="text-xs text-slate-500">
          <strong>Notes:</strong> All years are year to date (through March 01). Does not include data currently in process.
          All figures do not include warrants or warnings. All charges may be via jail booking arrest or misdemeanor citation.
          Camping data includes charges for Utah statutes: 11.12.080, 14.28.060, 15.08.080, 17.08.070, or 10.36.080.
          Panhandling data includes charges for Utah statute 41.6A.1009.
        </p>
      </div>
    </div>
  );
}

function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef(`session-${Date.now()}`);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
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
    "What are the biggest trends in the last 7 days?",
    "Which area has the most concerning crime increases?",
    "Tell me about the camping charge trends",
    "Compare Pioneer and Central precincts",
    "What's driving the call volume changes?",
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

export default function Dashboard() {
  const { data: weeklyStats } = useQuery<WeeklyAreaData[]>({
    queryKey: ["/api/dashboard/weekly-stats"],
  });

  const { data: callsComparison } = useQuery<CallsComparison[]>({
    queryKey: ["/api/dashboard/calls-comparison"],
  });

  const { data: campingData } = useQuery<CampingData>({
    queryKey: ["/api/dashboard/camping"],
  });

  const { data: insights, isLoading: insightsLoading, refetch: refetchInsights } = useQuery<Insight[]>({
    queryKey: ["/api/dashboard/insights"],
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const [analysisRefreshKey, setAnalysisRefreshKey] = useState(0);
  const { data: strategicAnalysis, isLoading: analysisLoading, isError: analysisError } = useQuery<StrategicAnalysisData>({
    queryKey: ["/api/dashboard/strategic-analysis", analysisRefreshKey],
    queryFn: async () => {
      const url = analysisRefreshKey > 0
        ? "/api/dashboard/strategic-analysis?refresh=true"
        : "/api/dashboard/strategic-analysis";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    staleTime: Infinity,
    retry: 1,
  });
  const refetchAnalysis = () => setAnalysisRefreshKey(k => k + 1);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-slc-navy rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slc-navy" data-testid="text-dashboard-title">SLCPD Leadership Dashboard</h1>
              <p className="text-sm text-slate-500">Data current as of March 1, 2026</p>
            </div>
          </div>
        </div>

        {insights && insights.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-slc-navy flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> AI-Generated Insights
              </h2>
              <Button variant="ghost" size="sm" onClick={() => refetchInsights()} data-testid="button-refresh-insights">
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
                <TabsTrigger value="areas" data-testid="tab-areas">Area Detail</TabsTrigger>
                <TabsTrigger value="camping" data-testid="tab-camping">Camping & Panhandling</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                {weeklyStats && callsComparison && (
                  <OverviewTab weeklyStats={weeklyStats} callsComparison={callsComparison} strategicAnalysis={strategicAnalysis} analysisLoading={analysisLoading} analysisError={analysisError} onRefreshAnalysis={() => refetchAnalysis()} />
                )}
              </TabsContent>

              <TabsContent value="areas">
                {weeklyStats && callsComparison && (
                  <AreaDetailTab weeklyStats={weeklyStats} callsComparison={callsComparison} />
                )}
              </TabsContent>

              <TabsContent value="camping">
                {campingData && <CampingTab campingData={campingData} />}
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:sticky lg:top-4 lg:self-start">
            <ChatPanel />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
