import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { StrategyNote } from "@shared/schema";
import { format } from "date-fns";
import {
  Lock, Eye, EyeOff, Users, Heart, Zap, ChevronDown, ChevronUp,
  Shield, Target, Send, User, StickyNote, CheckCircle2, Search,
  ArrowLeft, MessageSquare, Layers,
} from "lucide-react";

const PASSWORD = "SLCPD2026";

interface FocusArea {
  topic: string;
  pillar: "people" | "community" | "future";
  strategyRef?: string;
}

interface Team {
  name: string;
  category: "operations" | "support" | "leadership" | "external";
  focusAreas: FocusArea[];
}

const PILLAR_META = {
  people: { label: "Our People", color: "bg-[#F4C9B3]", textColor: "text-[#8B4513]", borderColor: "border-[#E8A98A]", icon: Users, tagBg: "bg-orange-100 text-orange-800" },
  community: { label: "Our Community", color: "bg-[#F5D5A0]", textColor: "text-[#7A5C1F]", borderColor: "border-[#E8C47A]", icon: Heart, tagBg: "bg-amber-100 text-amber-800" },
  future: { label: "Our Future", color: "bg-[#A8C8E8]", textColor: "text-[#1B4F72]", borderColor: "border-[#7BAED4]", icon: Zap, tagBg: "bg-blue-100 text-blue-800" },
};

const TEAMS: Team[] = [
  {
    name: "Wellness",
    category: "support",
    focusAreas: [
      { topic: "Wellness & Health", pillar: "people", strategyRef: "people" },
    ],
  },
  {
    name: "Emergency Management",
    category: "support",
    focusAreas: [
      { topic: "Support After an Event", pillar: "people", strategyRef: "people" },
      { topic: "Event Preparedness", pillar: "people", strategyRef: "gaps" },
    ],
  },
  {
    name: "Victim Advocates",
    category: "support",
    focusAreas: [
      { topic: "Support After an Event", pillar: "people", strategyRef: "people" },
    ],
  },
  {
    name: "Social Work",
    category: "support",
    focusAreas: [
      { topic: "Support After an Event", pillar: "people", strategyRef: "people" },
    ],
  },
  {
    name: "Analytics/Data",
    category: "support",
    focusAreas: [
      { topic: "Accountability, Transparency, Information Sharing, Crime Reduction & Deterrence", pillar: "people", strategyRef: "community" },
      { topic: "Data Sharing", pillar: "people", strategyRef: "future" },
    ],
  },
  {
    name: "Public Relations",
    category: "support",
    focusAreas: [
      { topic: "Transparency", pillar: "people", strategyRef: "community" },
      { topic: "Accountability, Transparency, Information Sharing, Crime Reduction & Deterrence", pillar: "people", strategyRef: "community" },
      { topic: "Community Education", pillar: "community", strategyRef: "community" },
      { topic: "Equal Access to Police and Community Resources", pillar: "community", strategyRef: "community" },
    ],
  },
  {
    name: "Chiefs",
    category: "leadership",
    focusAreas: [
      { topic: "Transparency", pillar: "people", strategyRef: "community" },
      { topic: "Empower Effective Decision Making / Building Trust", pillar: "people", strategyRef: "people" },
      { topic: "Culture of Learning", pillar: "people", strategyRef: "people" },
      { topic: "Involvement", pillar: "people", strategyRef: "community" },
      { topic: "Equal Access to Police and Community Resources", pillar: "community", strategyRef: "community" },
      { topic: "Protect the City", pillar: "community", strategyRef: "community" },
      { topic: "Growth", pillar: "community", strategyRef: "future" },
    ],
  },
  {
    name: "Training",
    category: "support",
    focusAreas: [
      { topic: "Training & Cross-Training", pillar: "people", strategyRef: "people" },
      { topic: "Professional Development, Succession Planning, Mentorship", pillar: "people", strategyRef: "people" },
      { topic: "Culture of Learning", pillar: "people", strategyRef: "people" },
      { topic: "Community Academy", pillar: "people", strategyRef: "community" },
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
  {
    name: "Investigations",
    category: "operations",
    focusAreas: [
      { topic: "Local, State, Federal Partnerships", pillar: "people", strategyRef: "community" },
    ],
  },
  {
    name: "Field Operations Bureau",
    category: "operations",
    focusAreas: [
      { topic: "Community-Oriented Policing (COP), Geographic Accountability & Responsibility", pillar: "people", strategyRef: "community" },
      { topic: "Improve Response Metrics", pillar: "people", strategyRef: "future" },
    ],
  },
  {
    name: "Patrol/Specialty Squads",
    category: "operations",
    focusAreas: [
      { topic: "Community-Oriented Policing (COP), Geographic Accountability & Responsibility", pillar: "people", strategyRef: "community" },
    ],
  },
  {
    name: "Recruitment",
    category: "support",
    focusAreas: [
      { topic: "Recruitment & Retention of Sworn & Professional Staff", pillar: "community", strategyRef: "people" },
    ],
  },
  {
    name: "Background Investigations",
    category: "support",
    focusAreas: [
      { topic: "Recruitment & Retention of Sworn & Professional Staff", pillar: "community", strategyRef: "people" },
      { topic: "Internal Communication", pillar: "community", strategyRef: "people" },
      { topic: "Recruitment & Retention — Workforce Reflects the Community", pillar: "community", strategyRef: "people" },
      { topic: "Growth", pillar: "community", strategyRef: "future" },
    ],
  },
  {
    name: "Partner Leaders",
    category: "external",
    focusAreas: [
      { topic: "Collaboration & Engagement with Community", pillar: "community", strategyRef: "community" },
      { topic: "Growth", pillar: "community", strategyRef: "future" },
    ],
  },
  {
    name: "Police Foundation",
    category: "external",
    focusAreas: [
      { topic: "Collaboration & Engagement with Community", pillar: "community", strategyRef: "community" },
      { topic: "Growth", pillar: "community", strategyRef: "future" },
    ],
  },
  {
    name: "BCLOs",
    category: "operations",
    focusAreas: [
      { topic: "Collaboration & Engagement with Community", pillar: "community", strategyRef: "community" },
      { topic: "Local, State, Federal Partnerships", pillar: "community", strategyRef: "community" },
    ],
  },
  {
    name: "DCLOs",
    category: "operations",
    focusAreas: [
      { topic: "Collaboration & Engagement with Community", pillar: "community", strategyRef: "community" },
      { topic: "Local, State, Federal Partnerships", pillar: "community", strategyRef: "community" },
      { topic: "Protect the City", pillar: "community", strategyRef: "community" },
    ],
  },
  {
    name: "Sergeants",
    category: "leadership",
    focusAreas: [
      { topic: "Performance Evaluations & Clear Expectations in Roles", pillar: "community", strategyRef: "people" },
    ],
  },
  {
    name: "Commanders",
    category: "leadership",
    focusAreas: [
      { topic: "Proactively Drive Legislative Direction, Engagement in Decisions", pillar: "community", strategyRef: "future" },
    ],
  },
  {
    name: "Crime Lab",
    category: "support",
    focusAreas: [
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
  {
    name: "Logistics",
    category: "support",
    focusAreas: [
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
  {
    name: "Ryan Day",
    category: "support",
    focusAreas: [
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
  {
    name: "IMS",
    category: "support",
    focusAreas: [
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
  {
    name: "Teresa McKinnon",
    category: "support",
    focusAreas: [
      { topic: "Financial Planning & Budget Preparedness", pillar: "future", strategyRef: "future" },
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
  {
    name: "Law Enforcement",
    category: "external",
    focusAreas: [
      { topic: "Local, State, Federal Partnerships", pillar: "community", strategyRef: "community" },
      { topic: "Proactively Drive Legislative Direction, Engagement in Decisions", pillar: "community", strategyRef: "future" },
    ],
  },
  {
    name: "Legislative Committee",
    category: "external",
    focusAreas: [
      { topic: "Proactively Drive Legislative Direction, Engagement in Decisions", pillar: "community", strategyRef: "future" },
      { topic: "Facilities, Technology, Fleet Modernization", pillar: "future", strategyRef: "future" },
    ],
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  operations: "Operations",
  support: "Support Units",
  leadership: "Leadership",
  external: "External / Partnerships",
};

function TeamNotes({ teamSlug, teamName }: { teamSlug: string; teamName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const sectionId = `team-${teamSlug}`;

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
        <span>Team Feedback ({notes.length})</span>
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
                placeholder={`Share your feedback, approval, or questions about ${teamName}'s focus areas...`}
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

function TopicNotes({ topicSlug, topicName }: { topicSlug: string; topicName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const sectionId = `topic-${topicSlug}`;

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
    <div className="mt-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slc-blue transition-colors"
        data-testid={`button-topic-notes-${topicSlug}`}
      >
        <MessageSquare className="w-3 h-3" />
        <span>Feedback ({notes.length})</span>
        {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      {isOpen && (
        <div className="mt-3 space-y-3">
          {notes.length > 0 && (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {notes.map((note) => (
                <div key={note.id} className={`rounded-lg p-3 text-sm ${note.implemented ? "bg-emerald-50 border border-emerald-200" : "bg-slate-50 border border-slate-200"}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-slate-700">{note.authorName}</span>
                    <span className="text-xs text-slate-400">{format(new Date(note.createdAt), "MMM d, yyyy")}</span>
                    {note.implemented && <span className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">Implemented</span>}
                  </div>
                  <p className="text-slate-600 leading-relaxed">{note.content}</p>
                </div>
              ))}
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-2 bg-white rounded-lg p-3 border border-slate-200">
            <Input placeholder="Your name" value={authorName} onChange={(e) => setAuthorName(e.target.value)} className="h-8 text-xs max-w-[180px]" data-testid={`input-topic-author-${topicSlug}`} />
            <div className="flex gap-2">
              <Textarea placeholder={`Your feedback on "${topicName}"...`} value={content} onChange={(e) => setContent(e.target.value)} className="text-xs min-h-[40px] resize-none" data-testid={`input-topic-content-${topicSlug}`} />
              <Button type="submit" size="sm" className="bg-slc-blue hover:bg-slc-blue/90 text-white self-end shrink-0 h-8 w-8 p-0" disabled={mutation.isPending || !authorName.trim() || !content.trim()} data-testid={`button-topic-submit-${topicSlug}`}>
                <Send className="w-3 h-3" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function TeamDetail({ team, onBack }: { team: Team; onBack: () => void }) {
  const byPillar = useMemo(() => {
    const grouped: Record<string, FocusArea[]> = { people: [], community: [], future: [] };
    team.focusAreas.forEach((fa) => {
      grouped[fa.pillar].push(fa);
    });
    return grouped;
  }, [team]);

  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-slc-blue hover:text-slc-navy font-medium mb-6 transition-colors" data-testid="button-back-to-teams">
        <ArrowLeft className="w-4 h-4" /> Back to all teams
      </button>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-slc-navy rounded-xl flex items-center justify-center">
          <Layers className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-slc-navy" data-testid="text-team-name">{team.name}</h2>
          <p className="text-sm text-slate-500">{team.focusAreas.length} strategic focus area{team.focusAreas.length !== 1 ? "s" : ""} across {Object.values(byPillar).filter(a => a.length > 0).length} pillar{Object.values(byPillar).filter(a => a.length > 0).length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="space-y-8">
        {(["people", "community", "future"] as const).map((pillar) => {
          const areas = byPillar[pillar];
          if (areas.length === 0) return null;
          const meta = PILLAR_META[pillar];
          const Icon = meta.icon;
          return (
            <div key={pillar} className={`rounded-xl border-2 ${meta.borderColor} overflow-hidden`}>
              <div className={`${meta.color} px-6 py-4 flex items-center gap-3`}>
                <Icon className={`w-5 h-5 ${meta.textColor}`} />
                <h3 className={`text-lg font-serif font-bold ${meta.textColor}`}>{meta.label}</h3>
                <Badge className={`${meta.tagBg} border-0 ml-auto`}>{areas.length} focus area{areas.length !== 1 ? "s" : ""}</Badge>
              </div>
              <div className="p-6 space-y-4 bg-white">
                {areas.map((fa, i) => (
                  <div key={i} className="border border-slate-100 rounded-lg p-4 hover:border-slate-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <Target className={`w-4 h-4 mt-0.5 ${meta.textColor}`} />
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800" data-testid={`text-focus-area-${i}`}>{fa.topic}</h4>
                        {fa.strategyRef && (
                          <a href={`/strategy#${fa.strategyRef}`} className="text-xs text-slc-blue hover:underline mt-1 inline-block" data-testid={`link-strategy-ref-${i}`}>
                            View in full strategy →
                          </a>
                        )}
                        <TopicNotes topicSlug={slugify(`${team.name}-${fa.topic}`)} topicName={fa.topic} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <TeamNotes teamSlug={slugify(team.name)} teamName={team.name} />
    </div>
  );
}

function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PASSWORD) {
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
          <h1 className="text-3xl font-serif font-bold text-slc-navy mb-3" data-testid="text-teams-locked">Strategy by Team</h1>
          <p className="text-slate-500 mb-8">This page contains internal strategic planning information. Enter the access code to continue.</p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative grow">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter access code"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 text-lg pr-12 ${error ? "border-red-400 ring-2 ring-red-100" : ""}`}
                data-testid="input-teams-password"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="h-12 px-8 bg-slc-navy hover:bg-slc-navy/90 text-white font-bold" data-testid="button-teams-unlock">Access</Button>
          </form>
          {error && <p className="text-red-500 text-sm mt-3 font-medium">Incorrect access code. Please try again.</p>}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function StrategyTeamsContent() {
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [search, setSearch] = useState("");
  const [filterPillar, setFilterPillar] = useState<"all" | "people" | "community" | "future">("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const filteredTeams = useMemo(() => {
    return TEAMS.filter((team) => {
      if (search && !team.name.toLowerCase().includes(search.toLowerCase()) && !team.focusAreas.some(fa => fa.topic.toLowerCase().includes(search.toLowerCase()))) return false;
      if (filterPillar !== "all" && !team.focusAreas.some(fa => fa.pillar === filterPillar)) return false;
      if (filterCategory !== "all" && team.category !== filterCategory) return false;
      return true;
    });
  }, [search, filterPillar, filterCategory]);

  const groupedTeams = useMemo(() => {
    const groups: Record<string, Team[]> = {};
    filteredTeams.forEach((team) => {
      if (!groups[team.category]) groups[team.category] = [];
      groups[team.category].push(team);
    });
    return groups;
  }, [filteredTeams]);

  const categoryOrder = ["operations", "support", "leadership", "external"];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navigation />
      <div className="max-w-5xl mx-auto px-4 py-8">
        {selectedTeam ? (
          <TeamDetail team={selectedTeam} onBack={() => setSelectedTeam(null)} />
        ) : (
          <>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-slc-navy rounded-lg flex items-center justify-center">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-serif font-bold text-slc-navy" data-testid="text-strategy-teams-title">Strategy by Team</h1>
                  <p className="text-sm text-slate-500">Find your team to see strategic focus areas and provide feedback</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  placeholder="Search teams or topics..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-10"
                  data-testid="input-search-teams"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-slate-400 font-medium self-center mr-1">Pillar:</span>
                {(["all", "people", "community", "future"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setFilterPillar(p)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      filterPillar === p
                        ? p === "all" ? "bg-slc-navy text-white" : `${PILLAR_META[p].color} ${PILLAR_META[p].textColor}`
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                    data-testid={`button-filter-pillar-${p}`}
                  >
                    {p === "all" ? "All Pillars" : PILLAR_META[p].label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-slate-400 font-medium self-center mr-1">Type:</span>
                {["all", ...categoryOrder].map((c) => (
                  <button
                    key={c}
                    onClick={() => setFilterCategory(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      filterCategory === c ? "bg-slc-navy text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                    data-testid={`button-filter-category-${c}`}
                  >
                    {c === "all" ? "All Types" : CATEGORY_LABELS[c]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 grid grid-cols-3 gap-3">
              {(["people", "community", "future"] as const).map((pillar) => {
                const meta = PILLAR_META[pillar];
                const Icon = meta.icon;
                const count = TEAMS.filter(t => t.focusAreas.some(fa => fa.pillar === pillar)).length;
                return (
                  <div key={pillar} className={`${meta.color} rounded-xl p-4 border ${meta.borderColor}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-4 h-4 ${meta.textColor}`} />
                      <span className={`text-sm font-bold ${meta.textColor}`}>{meta.label}</span>
                    </div>
                    <div className={`text-2xl font-bold ${meta.textColor}`}>{count}</div>
                    <div className={`text-xs ${meta.textColor} opacity-70`}>teams involved</div>
                  </div>
                );
              })}
            </div>

            {filteredTeams.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Search className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p className="font-medium">No teams match your search</p>
                <p className="text-sm mt-1">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="space-y-8">
                {categoryOrder.filter(c => groupedTeams[c]).map((cat) => (
                  <div key={cat}>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">{CATEGORY_LABELS[cat]}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {groupedTeams[cat].map((team) => (
                        <button
                          key={team.name}
                          onClick={() => setSelectedTeam(team)}
                          className="bg-white border border-slate-200 rounded-xl p-4 text-left hover:border-slc-blue hover:shadow-md transition-all group"
                          data-testid={`button-team-${slugify(team.name)}`}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-9 h-9 bg-slc-navy/10 rounded-lg flex items-center justify-center group-hover:bg-slc-navy/20 transition-colors">
                              <Shield className="w-4 h-4 text-slc-navy" />
                            </div>
                            <h4 className="font-semibold text-slate-800 group-hover:text-slc-navy transition-colors">{team.name}</h4>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {team.focusAreas.map((fa, i) => {
                              const meta = PILLAR_META[fa.pillar];
                              return (
                                <span key={i} className={`text-[10px] px-2 py-0.5 rounded-full ${meta.tagBg} font-medium leading-tight`}>
                                  {fa.topic.length > 35 ? fa.topic.substring(0, 35) + "…" : fa.topic}
                                </span>
                              );
                            })}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function StrategyTeams() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem("slcpd_access") === "granted");

  if (!isAuthenticated) {
    return <PasswordGate onUnlock={() => { sessionStorage.setItem("slcpd_access", "granted"); setIsAuthenticated(true); }} />;
  }

  return <StrategyTeamsContent />;
}
