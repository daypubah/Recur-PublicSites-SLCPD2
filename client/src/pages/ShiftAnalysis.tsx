import { useState, useMemo, useCallback, Fragment } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area,
} from "recharts";
import {
  Users, Shield, Clock, RotateCcw, Trash2,
  Plus, Minus, AlertTriangle, Eye, EyeOff, Download,
  Lightbulb, ChevronDown, ChevronRight, Zap, Check, ArrowRightLeft, UserCheck, Copy,
} from "lucide-react";

type Division = "Central" | "Pioneer" | "Liberty";
type Watch = "Days" | "Afters" | "Graves";

interface Squad {
  id: string;
  label: string;
  division: Division;
  watch: Watch;
  sergeantId: string;
  officerCount: number;
  shiftDuration: number;
  startHour: number;
  workDays: boolean[];
  enabled: boolean;
}

interface DivisionPool {
  totalOfficers: number;
  totalSergeants: number;
}

const DIVISIONS: Division[] = ["Central", "Pioneer", "Liberty"];
const DAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const DAY_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WATCH_COLORS: Record<Watch, string> = {
  Days: "bg-sky-100 text-sky-800",
  Afters: "bg-violet-100 text-violet-800",
  Graves: "bg-slate-700 text-white",
};
const DIV_COLORS: Record<Division, string> = {
  Central: "#005695",
  Pioneer: "#009CD1",
  Liberty: "#F2A900",
};
const LUNCH_HOURS = 1.5;
const IDEAL_MIN = 6;
const IDEAL_MAX = 7;
const MAX_WEEKLY_HOURS = 40;

const DEFAULT_POOLS: Record<Division, DivisionPool> = {
  Central: { totalOfficers: 59, totalSergeants: 10 },
  Pioneer: { totalOfficers: 56, totalSergeants: 9 },
  Liberty: { totalOfficers: 58, totalSergeants: 9 },
};

const DEFAULT_SQUADS: Squad[] = [
  { id: "C-D1", label: "A", division: "Central", watch: "Days", sergeantId: "Sgt-A", officerCount: 7, shiftDuration: 10, startHour: 6, workDays: [true, true, false, false, false, true, true], enabled: true },
  { id: "C-D2", label: "B", division: "Central", watch: "Days", sergeantId: "Sgt-B", officerCount: 6, shiftDuration: 10, startHour: 6, workDays: [false, true, true, true, false, false, true], enabled: true },
  { id: "C-D3", label: "C", division: "Central", watch: "Days", sergeantId: "Sgt-C", officerCount: 6, shiftDuration: 13, startHour: 6, workDays: [false, true, true, true, false, false, false], enabled: true },
  { id: "C-FP", label: "FP", division: "Central", watch: "Days", sergeantId: "Sgt-FP", officerCount: 3, shiftDuration: 10, startHour: 6, workDays: [true, false, false, false, true, true, true], enabled: true },
  { id: "C-A1", label: "D", division: "Central", watch: "Afters", sergeantId: "Sgt-D", officerCount: 7, shiftDuration: 10, startHour: 14, workDays: [false, false, false, true, true, true, true], enabled: true },
  { id: "C-A2", label: "E", division: "Central", watch: "Afters", sergeantId: "Sgt-E", officerCount: 6, shiftDuration: 10, startHour: 14, workDays: [true, true, false, false, false, true, true], enabled: true },
  { id: "C-A3", label: "F", division: "Central", watch: "Afters", sergeantId: "Sgt-F", officerCount: 6, shiftDuration: 13, startHour: 13, workDays: [true, true, true, false, false, false, false], enabled: true },
  { id: "C-G1", label: "G", division: "Central", watch: "Graves", sergeantId: "Sgt-G", officerCount: 6, shiftDuration: 10, startHour: 22, workDays: [true, false, false, false, true, true, true], enabled: true },
  { id: "C-G2", label: "H", division: "Central", watch: "Graves", sergeantId: "Sgt-H", officerCount: 6, shiftDuration: 10, startHour: 22, workDays: [false, true, true, true, true, false, false], enabled: true },
  { id: "C-G3", label: "I", division: "Central", watch: "Graves", sergeantId: "Sgt-I", officerCount: 6, shiftDuration: 13, startHour: 19, workDays: [false, true, true, false, false, false, true], enabled: true },

  { id: "P-D1", label: "J", division: "Pioneer", watch: "Days", sergeantId: "Sgt-J", officerCount: 6, shiftDuration: 10, startHour: 6, workDays: [true, false, false, false, true, true, true], enabled: true },
  { id: "P-D2", label: "K", division: "Pioneer", watch: "Days", sergeantId: "Sgt-K", officerCount: 8, shiftDuration: 10, startHour: 6, workDays: [false, true, true, true, true, false, false], enabled: true },
  { id: "P-D3", label: "L", division: "Pioneer", watch: "Days", sergeantId: "Sgt-L", officerCount: 6, shiftDuration: 13, startHour: 6, workDays: [false, false, false, true, true, true, false], enabled: true },
  { id: "P-A1", label: "M", division: "Pioneer", watch: "Afters", sergeantId: "Sgt-M", officerCount: 6, shiftDuration: 10, startHour: 14, workDays: [false, false, false, true, true, true, true], enabled: true },
  { id: "P-A2", label: "N", division: "Pioneer", watch: "Afters", sergeantId: "Sgt-N", officerCount: 6, shiftDuration: 10, startHour: 14, workDays: [true, true, true, true, false, false, false], enabled: true },
  { id: "P-A3", label: "O", division: "Pioneer", watch: "Afters", sergeantId: "Sgt-O", officerCount: 6, shiftDuration: 13, startHour: 13, workDays: [true, true, true, false, false, false, false], enabled: true },
  { id: "P-G1", label: "P", division: "Pioneer", watch: "Graves", sergeantId: "Sgt-P", officerCount: 6, shiftDuration: 10, startHour: 22, workDays: [false, true, true, true, true, false, false], enabled: true },
  { id: "P-G2", label: "Q", division: "Pioneer", watch: "Graves", sergeantId: "Sgt-Q", officerCount: 6, shiftDuration: 10, startHour: 22, workDays: [true, true, false, false, false, true, true], enabled: true },
  { id: "P-G3", label: "R", division: "Pioneer", watch: "Graves", sergeantId: "Sgt-R", officerCount: 6, shiftDuration: 13, startHour: 19, workDays: [false, false, false, true, true, true, false], enabled: true },

  { id: "L-D1", label: "S", division: "Liberty", watch: "Days", sergeantId: "Sgt-S", officerCount: 8, shiftDuration: 10, startHour: 6, workDays: [false, false, false, true, true, true, true], enabled: true },
  { id: "L-D2", label: "T", division: "Liberty", watch: "Days", sergeantId: "Sgt-T", officerCount: 6, shiftDuration: 10, startHour: 6, workDays: [true, true, true, false, false, false, true], enabled: true },
  { id: "L-D3", label: "U", division: "Liberty", watch: "Days", sergeantId: "Sgt-U", officerCount: 6, shiftDuration: 13, startHour: 6, workDays: [true, true, true, false, false, false, false], enabled: true },
  { id: "L-A1", label: "V", division: "Liberty", watch: "Afters", sergeantId: "Sgt-V", officerCount: 8, shiftDuration: 10, startHour: 14, workDays: [false, false, false, true, true, true, true], enabled: true },
  { id: "L-A2", label: "W", division: "Liberty", watch: "Afters", sergeantId: "Sgt-W", officerCount: 6, shiftDuration: 10, startHour: 14, workDays: [true, true, true, true, false, false, false], enabled: true },
  { id: "L-A3", label: "X", division: "Liberty", watch: "Afters", sergeantId: "Sgt-X", officerCount: 6, shiftDuration: 13, startHour: 13, workDays: [true, true, false, false, false, false, true], enabled: true },
  { id: "L-G1", label: "Y", division: "Liberty", watch: "Graves", sergeantId: "Sgt-Y", officerCount: 6, shiftDuration: 10, startHour: 22, workDays: [false, true, true, true, true, false, false], enabled: true },
  { id: "L-G2", label: "Z", division: "Liberty", watch: "Graves", sergeantId: "Sgt-Z", officerCount: 6, shiftDuration: 10, startHour: 22, workDays: [true, false, false, false, true, true, true], enabled: true },
  { id: "L-G3", label: "#", division: "Liberty", watch: "Graves", sergeantId: "Sgt-#", officerCount: 6, shiftDuration: 13, startHour: 19, workDays: [false, false, false, true, true, true, false], enabled: true },
];

function squadSize(s: Squad): number { return s.officerCount + 1; }

function effectiveSize(s: Squad): number {
  const total = squadSize(s);
  return s.shiftDuration >= 12 ? total * (s.shiftDuration - LUNCH_HOURS) / s.shiftDuration : total;
}

function weeklyHours(s: Squad): number {
  return s.workDays.filter(Boolean).length * s.shiftDuration;
}

function computeStaffing(squads: Squad[], divisionFilter?: Division, effective = true): number[][] {
  const grid = Array.from({ length: 24 }, () => Array(7).fill(0));
  for (const sq of squads) {
    if (!sq.enabled) continue;
    if (divisionFilter && sq.division !== divisionFilter) continue;
    const personnel = effective ? effectiveSize(sq) : squadSize(sq);
    for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
      if (!sq.workDays[dayIdx]) continue;
      for (let h = 0; h < sq.shiftDuration; h++) {
        const hour = (sq.startHour + h) % 24;
        const dayOffset = Math.floor((sq.startHour + h) / 24);
        grid[hour][(dayIdx + dayOffset) % 7] += personnel;
      }
    }
  }
  return grid;
}

function getGridStats(grid: number[][]) {
  let min = Infinity, max = 0, total = 0;
  for (let h = 0; h < 24; h++) for (let d = 0; d < 7; d++) {
    const v = grid[h][d]; if (v < min) min = v; if (v > max) max = v; total += v;
  }
  return { min: min === Infinity ? 0 : min, max, avg: total / 168 };
}

function getHeatColor(value: number, max: number): string {
  if (value === 0 || max === 0) return "#f8fafc";
  const ratio = value / max;
  return `rgb(255, ${Math.round(255 - ratio * 190)}, ${Math.round(255 - ratio * 190)})`;
}

function formatHour(h: number): string {
  if (h === 0) return "12 AM"; if (h < 12) return `${h} AM`; if (h === 12) return "12 PM"; return `${h - 12} PM`;
}

interface Constraint {
  id: string;
  type: "error" | "warning";
  message: string;
  squadId?: string;
}

function checkConstraints(squads: Squad[], pools: Record<Division, DivisionPool>): Constraint[] {
  const c: Constraint[] = [];
  for (const sq of squads.filter(s => s.enabled)) {
    if (sq.officerCount < IDEAL_MIN)
      c.push({ id: `low-${sq.id}`, type: "warning", message: `Squad ${sq.label} (${sq.division} ${sq.watch}): ${sq.officerCount} officers is below the ideal ${IDEAL_MIN}-${IDEAL_MAX} per sergeant`, squadId: sq.id });
    if (sq.officerCount > IDEAL_MAX)
      c.push({ id: `high-${sq.id}`, type: "warning", message: `Squad ${sq.label} (${sq.division} ${sq.watch}): ${sq.officerCount} officers exceeds the ideal ${IDEAL_MAX} per sergeant`, squadId: sq.id });
    const wh = weeklyHours(sq);
    if (wh > MAX_WEEKLY_HOURS)
      c.push({ id: `hrs-${sq.id}`, type: "error", message: `Squad ${sq.label} (${sq.division}): ${wh} hrs/week exceeds ${MAX_WEEKLY_HOURS}-hour limit (${sq.workDays.filter(Boolean).length} days × ${sq.shiftDuration}hr)`, squadId: sq.id });
    if (!sq.sergeantId.trim())
      c.push({ id: `sgt-${sq.id}`, type: "warning", message: `Squad ${sq.label} (${sq.division}): No sergeant ID assigned`, squadId: sq.id });
  }
  for (const div of DIVISIONS) {
    const divSq = squads.filter(s => s.division === div && s.enabled);
    const usedOff = divSq.reduce((s, q) => s + q.officerCount, 0);
    const usedSgt = divSq.length;
    const pool = pools[div];
    if (usedOff > pool.totalOfficers)
      c.push({ id: `pool-o-${div}`, type: "error", message: `${div}: ${usedOff} officers assigned but only ${pool.totalOfficers} available (${usedOff - pool.totalOfficers} over)` });
    if (usedSgt > pool.totalSergeants)
      c.push({ id: `pool-s-${div}`, type: "error", message: `${div}: ${usedSgt} squads need ${usedSgt} sergeants but only ${pool.totalSergeants} available` });
  }
  return c;
}

interface Recommendation {
  id: string; title: string; description: string; impact: string; severity: "high" | "medium" | "low";
  apply: (squads: Squad[]) => Squad[];
}

function generateRecommendations(squads: Squad[], staffing: number[][], pools: Record<Division, DivisionPool>): Recommendation[] {
  const recs: Recommendation[] = [];
  const enabled = squads.filter(s => s.enabled);

  const oversized = enabled.filter(s => s.officerCount > IDEAL_MAX);
  for (const sq of oversized) {
    const excess = sq.officerCount - IDEAL_MAX;
    recs.push({
      id: `split-${sq.id}`, severity: "high",
      title: `Split Squad ${sq.label} (${sq.division}) — ${sq.officerCount} officers exceeds ideal`,
      description: `Squad ${sq.label} has ${sq.officerCount} officers per sergeant. Reduce to ${IDEAL_MAX} and reassign ${excess} officer(s) to a smaller squad or create a new squad for better supervision ratios.`,
      impact: `Reduce to ${IDEAL_MAX} officers (ideal ratio)`,
      apply: prev => prev.map(s => s.id === sq.id ? { ...s, officerCount: IDEAL_MAX } : s),
    });
  }

  for (const sq of enabled) {
    const wh = weeklyHours(sq);
    if (wh > MAX_WEEKLY_HOURS) {
      const idealDays = Math.floor(MAX_WEEKLY_HOURS / sq.shiftDuration);
      recs.push({
        id: `hours-${sq.id}`, severity: "high",
        title: `Squad ${sq.label} (${sq.division}): Reduce to ${idealDays} work days`,
        description: `Currently ${sq.workDays.filter(Boolean).length} days × ${sq.shiftDuration}hr = ${wh} hrs/week, exceeding the ${MAX_WEEKLY_HOURS}-hour limit. Reducing to ${idealDays} days = ${idealDays * sq.shiftDuration} hrs.`,
        impact: `${wh}hr → ${idealDays * sq.shiftDuration}hr/week`,
        apply: prev => prev.map(s => {
          if (s.id !== sq.id) return s;
          const newDays = [...s.workDays];
          let active = newDays.filter(Boolean).length;
          for (let i = 6; i >= 0 && active > idealDays; i--) { if (newDays[i]) { newDays[i] = false; active--; } }
          return { ...s, workDays: newDays };
        }),
      });
    }
  }

  const dayTotals = Array.from({ length: 7 }, (_, d) => staffing.reduce((sum, row) => sum + row[d], 0));
  const maxDT = Math.max(...dayTotals), minDT = Math.min(...dayTotals);
  const minDI = dayTotals.indexOf(minDT), maxDI = dayTotals.indexOf(maxDT);
  if (maxDT > 0 && (maxDT - minDT) / maxDT > 0.15) {
    const candidates = enabled.filter(s => s.workDays[maxDI] && !s.workDays[minDI]);
    if (candidates.length > 0) {
      const c = candidates.reduce((b, s) => squadSize(s) > squadSize(b) ? s : b, candidates[0]);
      recs.push({
        id: `balance-${c.id}`, severity: "medium",
        title: `Add ${DAY_FULL[minDI]} to Squad ${c.label} (${c.division})`,
        description: `${DAY_FULL[minDI]} has the lowest coverage (${Math.round(minDT)} officer-hours) vs ${DAY_FULL[maxDI]} (${Math.round(maxDT)}). Adding ${DAY_FULL[minDI]} to Squad ${c.label} would help balance — check this doesn't exceed 40 hrs/week.`,
        impact: `+${squadSize(c)} on ${DAY_FULL[minDI]}`,
        apply: prev => prev.map(s => { if (s.id !== c.id) return s; const nd = [...s.workDays]; nd[minDI] = true; return { ...s, workDays: nd }; }),
      });
    }
  }

  const hourlyAvg = Array.from({ length: 24 }, (_, h) => staffing[h].reduce((a, b) => a + b, 0) / 7);
  const overallAvg = hourlyAvg.reduce((a, b) => a + b, 0) / 24;
  const gapHours = hourlyAvg.map((v, h) => ({ h, v })).filter(x => x.v < overallAvg * 0.55);
  if (gapHours.length > 0) {
    const gh = gapHours[0];
    for (const div of DIVISIONS) {
      const divSq = enabled.filter(s => s.division === div);
      const divStaffing = computeStaffing(squads, div);
      const divHourly = Array.from({ length: 24 }, (_, h) => divStaffing[h].reduce((a, b) => a + b, 0) / 7);
      const divMin = Math.min(...divHourly);
      if (divMin < 4) {
        const minH = divHourly.indexOf(divMin);
        const tenHr = divSq.filter(s => s.shiftDuration <= 10);
        if (tenHr.length > 0) {
          const best = tenHr[0];
          recs.push({
            id: `extend-${best.id}`, severity: "medium",
            title: `Extend Squad ${best.label} (${div}) to 13-hour shift`,
            description: `${div} drops to ~${Math.round(divMin)} effective officers at ${formatHour(minH)}. Converting Squad ${best.label} from ${best.shiftDuration}hr to 13hr adds 3 hours of coverage (11.5 effective after lunch).`,
            impact: `+3hrs coverage for ${div}`,
            apply: prev => prev.map(s => s.id === best.id ? { ...s, shiftDuration: 13, workDays: s.workDays.map((d, i) => { const active = s.workDays.filter(Boolean).length; return active <= 3 ? d : (i < 3 ? d : false); }) } : s),
          });
        }
      }
    }
  }

  return recs;
}

function exportReport(squads: Squad[], staffing: number[][], stats: ReturnType<typeof getGridStats>, pools: Record<Division, DivisionPool>) {
  const lines: string[] = [];
  lines.push("# SLCPD Shift Analysis Report");
  lines.push(`Generated: ${new Date().toLocaleString()}\n`);
  lines.push("## Division Resources");
  for (const div of DIVISIONS) {
    const p = pools[div]; const sq = squads.filter(s => s.division === div && s.enabled);
    lines.push(`- **${div}**: ${p.totalOfficers} officers, ${p.totalSergeants} sergeants → ${sq.length} squads, ${sq.reduce((s, q) => s + q.officerCount, 0)} officers assigned`);
  }
  lines.push(`\n## Coverage Summary`);
  lines.push(`- Peak: ${Math.round(stats.max)} effective officers`);
  lines.push(`- Minimum: ${Math.round(stats.min)} effective officers`);
  lines.push(`- Average: ${Math.round(stats.avg)} effective officers`);
  lines.push(`- *Effective = headcount minus staggered 1.5hr lunch for 12/13hr shifts*\n`);
  lines.push("## Staffing Heatmap (Effective Officers)");
  lines.push("| Hour | " + DAY_FULL.map(d => d.substring(0, 3)).join(" | ") + " |");
  lines.push("|------|" + DAY_FULL.map(() => "----").join("|") + "|");
  for (let h = 0; h < 24; h++) lines.push(`| ${formatHour(h).padEnd(5)} | ${staffing[h].map(v => Math.round(v).toString().padStart(3)).join(" | ")} |`);
  lines.push("\n## Squad Details");
  for (const div of DIVISIONS) {
    lines.push(`\n### ${div}`);
    for (const sq of squads.filter(s => s.division === div)) {
      const days = sq.workDays.map((d, i) => d ? DAY_LABELS[i] : null).filter(Boolean).join("/");
      const end = (sq.startHour + sq.shiftDuration) % 24;
      const lunch = sq.shiftDuration >= 12 ? ` (1.5hr lunch → ${(sq.shiftDuration - 1.5).toFixed(1)}hr effective)` : "";
      lines.push(`- **${sq.label}** [${sq.id}] ${sq.watch}: Sgt ${sq.sergeantId} + ${sq.officerCount} officers, ${sq.shiftDuration}hr${lunch}, ${formatHour(sq.startHour)}-${formatHour(end)}, ${days}, ${weeklyHours(sq)}hr/wk ${!sq.enabled ? '[DISABLED]' : ''}`);
    }
  }
  const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = `SLCPD_Shift_Analysis_${new Date().toISOString().split('T')[0]}.md`; a.click();
}

export default function ShiftAnalysis() {
  const [squads, setSquads] = useState<Squad[]>(() => DEFAULT_SQUADS.map(s => ({ ...s, workDays: [...s.workDays] })));
  const [pools, setPools] = useState<Record<Division, DivisionPool>>(() => ({ ...DEFAULT_POOLS }));
  const [divisionFilter, setDivisionFilter] = useState<"all" | Division>("all");
  const [showThirteenOnly, setShowThirteenOnly] = useState(false);
  const [nextId, setNextId] = useState(1);
  const [recsOpen, setRecsOpen] = useState(false);
  const [appliedRecs, setAppliedRecs] = useState<Set<string>>(new Set());

  const filter = divisionFilter === "all" ? undefined : divisionFilter;

  const staffing = useMemo(() => computeStaffing(squads, filter), [squads, filter]);
  const stats = useMemo(() => getGridStats(staffing), [staffing]);

  const without13 = useMemo(() => {
    const mod = squads.map(s => s.shiftDuration >= 12 ? { ...s, enabled: false } : s);
    return computeStaffing(mod, filter);
  }, [squads, filter]);
  const without13Stats = useMemo(() => getGridStats(without13), [without13]);

  const constraints = useMemo(() => checkConstraints(squads, pools), [squads, pools]);
  const errors = constraints.filter(c => c.type === "error");
  const warnings = constraints.filter(c => c.type === "warning");

  const recommendations = useMemo(() => generateRecommendations(squads, staffing, pools), [squads, staffing, pools]);

  const divSummaries = useMemo(() => {
    return DIVISIONS.map(div => {
      const divSq = squads.filter(s => s.division === div && s.enabled);
      const usedOff = divSq.reduce((s, q) => s + q.officerCount, 0);
      const usedSgt = divSq.length;
      const pool = pools[div];
      return { div, usedOff, usedSgt, pool, unassignedOff: pool.totalOfficers - usedOff, unassignedSgt: pool.totalSergeants - usedSgt };
    });
  }, [squads, pools]);

  const totalOfficers = useMemo(() =>
    squads.filter(s => s.enabled && (!filter || s.division === filter)).reduce((sum, s) => sum + squadSize(s), 0),
  [squads, filter]);

  const thirteenCount = useMemo(() =>
    squads.filter(s => s.shiftDuration >= 12 && s.enabled && (!filter || s.division === filter)).reduce((sum, s) => sum + squadSize(s), 0),
  [squads, filter]);

  const displaySquads = useMemo(() => {
    let f = squads.slice();
    if (filter) f = f.filter(s => s.division === filter);
    if (showThirteenOnly) f = f.filter(s => s.shiftDuration >= 12);
    return f;
  }, [squads, filter, showThirteenOnly]);

  const hourlyChart = useMemo(() =>
    Array.from({ length: 24 }, (_, h) => ({
      hour: h.toString().padStart(2, '0'),
      current: Math.round(staffing[h].reduce((a, b) => a + b, 0) / 7 * 10) / 10,
      without13: Math.round(without13[h].reduce((a, b) => a + b, 0) / 7 * 10) / 10,
    })),
  [staffing, without13]);

  const perDivChart = useMemo(() => {
    if (filter) return null;
    return Array.from({ length: 24 }, (_, h) => ({
      hour: h.toString().padStart(2, '0'),
      Central: Math.round(computeStaffing(squads, "Central")[h].reduce((a, b) => a + b, 0) / 7 * 10) / 10,
      Pioneer: Math.round(computeStaffing(squads, "Pioneer")[h].reduce((a, b) => a + b, 0) / 7 * 10) / 10,
      Liberty: Math.round(computeStaffing(squads, "Liberty")[h].reduce((a, b) => a + b, 0) / 7 * 10) / 10,
    }));
  }, [squads, filter]);

  const minSlots = useMemo(() => {
    const slots: { hour: number; day: number; value: number }[] = [];
    for (let h = 0; h < 24; h++) for (let d = 0; d < 7; d++) slots.push({ hour: h, day: d, value: staffing[h][d] });
    slots.sort((a, b) => a.value - b.value);
    return slots.slice(0, 5);
  }, [staffing]);

  const updateSquad = useCallback((id: string, u: Partial<Squad>) => {
    setSquads(prev => prev.map(s => s.id === id ? { ...s, ...u } : s));
  }, []);

  const addSquad = useCallback((div: Division) => {
    const n = nextId;
    setNextId(n + 1);
    setSquads(prev => [...prev, {
      id: `${div[0]}-new${n}`, label: `New-${n}`, division: div, watch: "Days",
      sergeantId: "", officerCount: 6, shiftDuration: 10, startHour: 6,
      workDays: [false, true, true, true, true, false, false], enabled: true,
    }]);
  }, [nextId]);

  const removeSquad = useCallback((id: string) => {
    setSquads(prev => prev.filter(s => s.id !== id));
  }, []);

  const duplicateSquad = useCallback((sq: Squad) => {
    const n = nextId;
    setNextId(n + 1);
    setSquads(prev => [...prev, { ...sq, id: `${sq.division[0]}-dup${n}`, label: `${sq.label}-copy`, sergeantId: "", workDays: [...sq.workDays] }]);
  }, [nextId]);

  const resetAll = useCallback(() => {
    setSquads(DEFAULT_SQUADS.map(s => ({ ...s, workDays: [...s.workDays] })));
    setPools({ ...DEFAULT_POOLS });
    setAppliedRecs(new Set());
  }, []);

  const toggleAll13 = useCallback(() => {
    setSquads(prev => {
      const any13 = prev.some(s => s.shiftDuration >= 12 && s.enabled);
      return prev.map(s => s.shiftDuration >= 12 ? { ...s, enabled: !any13 } : s);
    });
  }, []);

  const applyRec = useCallback((rec: Recommendation) => {
    setSquads(prev => rec.apply(prev));
    setAppliedRecs(prev => new Set(prev).add(rec.id));
  }, []);

  const any13Enabled = squads.some(s => s.shiftDuration >= 12 && s.enabled);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="max-w-[1400px] mx-auto px-4 py-8">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slc-navy flex items-center gap-2" data-testid="text-shift-title">
            <Shield className="w-6 h-6" /> Shift Analysis & Squad Builder
          </h1>
          <p className="text-slate-600 mt-1 max-w-3xl">
            Configure squads across Central, Pioneer, and Liberty divisions. Each squad has 1 sergeant supervising officers (ideal: {IDEAL_MIN}-{IDEAL_MAX}).
            All schedules target a {MAX_WEEKLY_HOURS}-hour work week. Shifts of 12+ hours include a mandatory {LUNCH_HOURS}-hour lunch (coverage is adjusted automatically).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {divSummaries.map(({ div, usedOff, usedSgt, pool, unassignedOff, unassignedSgt }) => (
            <Card key={div} className={`border-2 ${unassignedOff < 0 || unassignedSgt < 0 ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}>
              <CardContent className="p-4">
                <h3 className="font-semibold text-slc-navy text-sm mb-2 flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: DIV_COLORS[div] }} />
                  {div} Division
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                  <div>
                    <label className="text-slate-500">Total Officers</label>
                    <input type="number" min={0} value={pool.totalOfficers}
                      onChange={e => setPools(p => ({ ...p, [div]: { ...p[div], totalOfficers: parseInt(e.target.value) || 0 } }))}
                      className="w-full border border-slate-300 rounded px-2 py-1 font-semibold text-sm" data-testid={`input-officers-${div}`} />
                  </div>
                  <div>
                    <label className="text-slate-500">Total Sergeants</label>
                    <input type="number" min={0} value={pool.totalSergeants}
                      onChange={e => setPools(p => ({ ...p, [div]: { ...p[div], totalSergeants: parseInt(e.target.value) || 0 } }))}
                      className="w-full border border-slate-300 rounded px-2 py-1 font-semibold text-sm" data-testid={`input-sergeants-${div}`} />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-slate-600">Assigned:</span>
                    <span className="font-bold">{usedOff}</span>
                    <span className={`text-[10px] px-1 rounded ${unassignedOff < 0 ? 'bg-red-200 text-red-800' : unassignedOff > 0 ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                      {unassignedOff < 0 ? `${Math.abs(unassignedOff)} over` : unassignedOff > 0 ? `${unassignedOff} free` : 'exact'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-slate-600">Sgts used:</span>
                    <span className="font-bold">{usedSgt}</span>
                    <span className={`text-[10px] px-1 rounded ${unassignedSgt < 0 ? 'bg-red-200 text-red-800' : unassignedSgt > 0 ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                      {unassignedSgt < 0 ? `${Math.abs(unassignedSgt)} over` : unassignedSgt > 0 ? `${unassignedSgt} free` : 'exact'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex gap-1 bg-white border border-slate-200 rounded-lg p-1">
            {(["all", ...DIVISIONS] as const).map(d => (
              <Button key={d} size="sm" variant={divisionFilter === d ? "default" : "ghost"}
                className={divisionFilter === d ? "bg-slc-navy hover:bg-slc-navy/90" : ""}
                onClick={() => setDivisionFilter(d)} data-testid={`button-filter-${d.toString().toLowerCase()}`}>
                {d === "all" ? "All Divisions" : d}
              </Button>
            ))}
          </div>
          <Button size="sm" variant="outline" onClick={toggleAll13}
            className={`gap-1.5 ${!any13Enabled ? 'border-red-300 bg-red-50 text-red-700' : ''}`} data-testid="button-toggle-13hr">
            {any13Enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {any13Enabled ? "Disable 12/13hr" : "Enable 12/13hr"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setShowThirteenOnly(!showThirteenOnly)}
            className={showThirteenOnly ? "bg-amber-50 border-amber-300" : ""} data-testid="button-show-13-only">
            {showThirteenOnly ? "Show All" : "12/13hr Only"}
          </Button>
          <Button size="sm" variant="outline" onClick={resetAll} className="gap-1.5" data-testid="button-reset">
            <RotateCcw className="w-3 h-3" /> Reset
          </Button>
          <Button size="sm" variant="outline" onClick={() => exportReport(squads, staffing, stats, pools)} className="gap-1.5" data-testid="button-export">
            <Download className="w-3 h-3" /> Export
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          <Card><CardContent className="p-3">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Total Personnel</p>
            <p className="text-xl font-bold text-slc-navy" data-testid="text-total">{totalOfficers}</p>
          </CardContent></Card>
          <Card><CardContent className="p-3">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">On 12/13hr</p>
            <p className="text-xl font-bold text-amber-600" data-testid="text-13hr">{thirteenCount}
              <span className="text-xs font-normal text-slate-500 ml-1">({totalOfficers > 0 ? Math.round(thirteenCount / totalOfficers * 100) : 0}%)</span>
            </p>
          </CardContent></Card>
          <Card><CardContent className="p-3">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Peak (eff.)</p>
            <p className="text-xl font-bold text-green-700" data-testid="text-peak">{Math.round(stats.max)}</p>
          </CardContent></Card>
          <Card><CardContent className="p-3">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Min (eff.)</p>
            <p className="text-xl font-bold text-red-700" data-testid="text-min">{Math.round(stats.min)}</p>
          </CardContent></Card>
          <Card><CardContent className="p-3">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Avg (eff.)</p>
            <p className="text-xl font-bold text-slate-700" data-testid="text-avg">{Math.round(stats.avg)}</p>
          </CardContent></Card>
          <Card><CardContent className="p-3">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">12/13hr Bonus</p>
            <p className="text-xl font-bold text-emerald-600" data-testid="text-bonus">+{Math.round(stats.avg - without13Stats.avg)}</p>
          </CardContent></Card>
        </div>

        {constraints.length > 0 && (
          <Card className={`mb-6 ${errors.length > 0 ? 'border-red-300 bg-red-50' : 'border-amber-300 bg-amber-50'}`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className={`w-5 h-5 mt-0.5 shrink-0 ${errors.length > 0 ? 'text-red-600' : 'text-amber-600'}`} />
                <div className="space-y-1">
                  <p className="font-semibold text-sm">{errors.length > 0 ? 'Constraint Violations' : 'Warnings'}</p>
                  {errors.map(c => <p key={c.id} className="text-xs text-red-700">&#x2716; {c.message}</p>)}
                  {warnings.map(c => <p key={c.id} className="text-xs text-amber-700">&#x26A0; {c.message}</p>)}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-slate-200 mb-6">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-slc-navy flex items-center gap-2">
                <UserCheck className="w-4 h-4" /> Squad Configuration
                <span className="text-xs font-normal text-slate-500">— 1 sergeant + officers per squad; crew works together on same days</span>
              </CardTitle>
              <div className="flex gap-1">
                {(filter ? [filter] : DIVISIONS).map(div => (
                  <Button key={div} size="sm" variant="outline" className="gap-1 text-xs h-7"
                    onClick={() => addSquad(div)} data-testid={`button-add-${div.toLowerCase()}`}>
                    <Plus className="w-3 h-3" /> {div}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-2 py-2 text-left font-medium text-slate-600 w-14">Squad</th>
                    {!filter && <th className="px-2 py-2 text-left font-medium text-slate-600 w-16">Div</th>}
                    <th className="px-2 py-2 text-left font-medium text-slate-600 w-16">Watch</th>
                    <th className="px-2 py-2 text-left font-medium text-slate-600 w-20">Sgt ID</th>
                    <th className="px-2 py-2 text-center font-medium text-slate-600 w-20">Officers</th>
                    <th className="px-2 py-2 text-center font-medium text-slate-600 w-12">Total</th>
                    <th className="px-2 py-2 text-center font-medium text-slate-600 w-14">Hrs</th>
                    <th className="px-2 py-2 text-center font-medium text-slate-600 w-16">Start</th>
                    {DAY_LABELS.map(d => <th key={d} className="px-0 py-2 text-center font-medium text-slate-600 w-7">{d}</th>)}
                    <th className="px-2 py-2 text-center font-medium text-slate-600 w-14">Hrs/Wk</th>
                    <th className="px-1 py-2 text-center font-medium text-slate-600 w-16"></th>
                  </tr>
                </thead>
                <tbody>
                  {displaySquads.map((sq, idx) => {
                    const prev = idx > 0 ? displaySquads[idx - 1] : null;
                    const divider = prev && (prev.division !== sq.division || prev.watch !== sq.watch);
                    const wh = weeklyHours(sq);
                    const overHrs = wh > MAX_WEEKLY_HOURS;
                    const overSize = sq.officerCount > IDEAL_MAX;
                    const underSize = sq.officerCount < IDEAL_MIN;

                    return (
                      <Fragment key={sq.id}>
                        {divider && <tr><td colSpan={20} className="h-px bg-slate-300" /></tr>}
                        <tr className={`border-b border-slate-100 transition-opacity
                          ${!sq.enabled ? 'opacity-30' : ''}
                          ${sq.shiftDuration >= 12 ? 'bg-amber-50/60' : ''}
                          ${overHrs ? 'bg-red-50/60' : ''}`}>
                          <td className="px-2 py-1">
                            <input value={sq.label} onChange={e => updateSquad(sq.id, { label: e.target.value })}
                              className="w-12 font-mono font-bold text-slc-navy border-b border-transparent hover:border-slate-300 focus:border-slc-navy outline-none bg-transparent text-sm"
                              data-testid={`input-label-${sq.id}`} />
                          </td>
                          {!filter && <td className="px-2 py-1 text-xs text-slate-600">{sq.division}</td>}
                          <td className="px-2 py-1">
                            <select value={sq.watch} onChange={e => updateSquad(sq.id, { watch: e.target.value as Watch })}
                              className={`text-[10px] px-1 py-0.5 rounded-full font-medium border-0 cursor-pointer ${WATCH_COLORS[sq.watch]}`}
                              data-testid={`select-watch-${sq.id}`}>
                              <option value="Days">Days</option>
                              <option value="Afters">Afters</option>
                              <option value="Graves">Graves</option>
                            </select>
                          </td>
                          <td className="px-2 py-1">
                            <input value={sq.sergeantId} onChange={e => updateSquad(sq.id, { sergeantId: e.target.value })}
                              placeholder="Badge #" className="w-16 text-xs border-b border-transparent hover:border-slate-300 focus:border-slc-navy outline-none bg-transparent"
                              data-testid={`input-sgt-${sq.id}`} />
                          </td>
                          <td className="px-2 py-1">
                            <div className="flex items-center justify-center gap-0.5">
                              <button className="w-5 h-5 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center"
                                onClick={() => updateSquad(sq.id, { officerCount: Math.max(0, sq.officerCount - 1) })} data-testid={`btn-dec-${sq.id}`}>
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className={`w-6 text-center font-bold text-sm ${overSize ? 'text-red-600' : underSize ? 'text-amber-600' : 'text-slate-800'}`}>{sq.officerCount}</span>
                              <button className="w-5 h-5 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center"
                                onClick={() => updateSquad(sq.id, { officerCount: sq.officerCount + 1 })} data-testid={`btn-inc-${sq.id}`}>
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                          <td className="px-2 py-1 text-center text-xs font-semibold text-slate-500">{squadSize(sq)}</td>
                          <td className="px-2 py-1 text-center">
                            <select value={sq.shiftDuration} onChange={e => updateSquad(sq.id, { shiftDuration: parseInt(e.target.value) })}
                              className={`text-xs px-1 py-0.5 rounded border cursor-pointer ${sq.shiftDuration >= 12 ? 'border-amber-400 bg-amber-100 font-bold text-amber-800' : 'border-slate-300'}`}
                              data-testid={`select-dur-${sq.id}`}>
                              <option value={8}>8</option><option value={10}>10</option><option value={12}>12</option><option value={13}>13</option>
                            </select>
                          </td>
                          <td className="px-2 py-1 text-center">
                            <select value={sq.startHour} onChange={e => updateSquad(sq.id, { startHour: parseInt(e.target.value) })}
                              className="text-xs px-1 py-0.5 rounded border border-slate-300 cursor-pointer" data-testid={`select-start-${sq.id}`}>
                              {Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{formatHour(h)}</option>)}
                            </select>
                          </td>
                          {DAY_LABELS.map((_, di) => (
                            <td key={di} className="px-0 py-1 text-center">
                              <input type="checkbox" checked={sq.workDays[di]}
                                onChange={() => { const nd = [...sq.workDays]; nd[di] = !nd[di]; updateSquad(sq.id, { workDays: nd }); }}
                                className="w-3.5 h-3.5 accent-slc-navy cursor-pointer" data-testid={`chk-${sq.id}-${di}`} />
                            </td>
                          ))}
                          <td className={`px-2 py-1 text-center text-xs font-semibold ${overHrs ? 'text-red-600' : 'text-slate-600'}`}>
                            {wh}{overHrs && '!'}
                          </td>
                          <td className="px-1 py-1">
                            <div className="flex items-center gap-0.5">
                              <input type="checkbox" checked={sq.enabled} onChange={() => updateSquad(sq.id, { enabled: !sq.enabled })}
                                className="w-3 h-3 accent-green-600 cursor-pointer" data-testid={`chk-on-${sq.id}`} />
                              <button onClick={() => duplicateSquad(sq)} className="w-5 h-5 rounded hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600"
                                title="Duplicate" data-testid={`btn-dup-${sq.id}`}><Copy className="w-3 h-3" /></button>
                              <button onClick={() => removeSquad(sq.id)} className="w-5 h-5 rounded hover:bg-red-100 flex items-center justify-center text-slate-400 hover:text-red-600"
                                title="Remove" data-testid={`btn-del-${sq.id}`}><Trash2 className="w-3 h-3" /></button>
                            </div>
                          </td>
                        </tr>
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className={`mb-6 transition-colors ${recsOpen ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200'}`}>
          <button onClick={() => { setRecsOpen(!recsOpen); setAppliedRecs(new Set()); }}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-amber-50/50 rounded-t-lg transition-colors" data-testid="button-toggle-recs">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <span className="font-semibold text-slc-navy text-sm">Efficiency Recommendations</span>
              {recommendations.length > 0
                ? <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">{recommendations.length}</span>
                : <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">No issues</span>}
            </div>
            {recsOpen ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
          </button>
          {recsOpen && (
            <CardContent className="pt-0 pb-4 px-4">
              {recommendations.length === 0 ? (
                <div className="flex items-center gap-2 text-green-700 text-sm py-2">
                  <Check className="w-4 h-4" /> Current configuration looks well-balanced.
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">Suggestions based on your configuration. Click "Apply" to make a change instantly.</p>
                  {recommendations.map(rec => {
                    const done = appliedRecs.has(rec.id);
                    return (
                      <div key={rec.id} className={`rounded-lg border p-3 ${done ? 'border-green-200 bg-green-50' : rec.severity === 'high' ? 'border-red-200 bg-red-50/50' : rec.severity === 'medium' ? 'border-amber-200 bg-amber-50/50' : 'border-slate-200 bg-white'}`}
                        data-testid={`rec-${rec.id}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${rec.severity === 'high' ? 'bg-red-100 text-red-700' : rec.severity === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{rec.severity}</span>
                              <h4 className="font-semibold text-sm text-slate-800">{rec.title}</h4>
                            </div>
                            <p className="text-xs text-slate-600">{rec.description}</p>
                            <p className="text-xs font-medium text-emerald-700 mt-1 flex items-center gap-1"><Zap className="w-3 h-3" /> {rec.impact}</p>
                          </div>
                          <Button size="sm" disabled={done} onClick={() => !done && applyRec(rec)}
                            className={`shrink-0 gap-1 text-xs ${done ? 'border-green-300 text-green-700 bg-green-50' : 'bg-slc-navy hover:bg-slc-navy/90'}`}
                            variant={done ? "outline" : "default"} data-testid={`btn-apply-${rec.id}`}>
                            {done ? <><Check className="w-3 h-3" /> Applied</> : <><ArrowRightLeft className="w-3 h-3" /> Apply</>}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          )}
        </Card>

        <Card className="border-slate-200 mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slc-navy flex items-center gap-2">
              <Users className="w-4 h-4" /> Effective Staffing Heatmap
              <span className="text-xs font-normal text-slate-500">
                — officers available for service (after {LUNCH_HOURS}hr lunch deduction on 12/13hr shifts)
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse" data-testid="table-heatmap">
                <thead>
                  <tr>
                    <th className="px-2 py-1.5 text-left font-medium text-slate-600 border-b border-slate-200 w-20">Hour</th>
                    {DAY_FULL.map((d, i) => <th key={i} className="px-2 py-1.5 text-center font-medium text-slate-600 border-b border-slate-200 min-w-[70px]">{d.substring(0, 3)}</th>)}
                    <th className="px-2 py-1.5 text-center font-medium text-slate-600 border-b border-slate-200 min-w-[50px]">Avg</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 24 }, (_, h) => {
                    const row = staffing[h];
                    const avg = row.reduce((a, b) => a + b, 0) / 7;
                    return (
                      <tr key={h}>
                        <td className="px-2 py-1 font-mono text-xs text-slate-600 border-r border-slate-200 whitespace-nowrap">{formatHour(h)}</td>
                        {row.map((val, d) => (
                          <td key={d} className="px-2 py-1 text-center font-bold text-xs border border-slate-100"
                            style={{ backgroundColor: getHeatColor(val, stats.max), color: val > stats.max * 0.65 ? '#fff' : '#1e293b' }}
                            data-testid={`cell-${h}-${d}`}>
                            {Math.round(val)}
                          </td>
                        ))}
                        <td className="px-2 py-1 text-center text-xs font-semibold text-slate-700 bg-slate-50 border-l border-slate-200">{Math.round(avg)}</td>
                      </tr>
                    );
                  })}
                  <tr className="border-t-2 border-slate-300 bg-slate-50">
                    <td className="px-2 py-1.5 font-semibold text-xs text-slate-700">Daily Avg</td>
                    {Array.from({ length: 7 }, (_, d) => (
                      <td key={d} className="px-2 py-1.5 text-center font-bold text-xs text-slate-700">{Math.round(staffing.reduce((s, r) => s + r[d], 0) / 24)}</td>
                    ))}
                    <td className="px-2 py-1.5 text-center font-bold text-xs text-slc-navy">{Math.round(stats.avg)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {minSlots.length > 0 && minSlots[0].value < stats.avg * 0.7 && (
          <Card className="border-red-200 bg-red-50 mb-6">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-red-800 text-sm">Lowest Staffing Windows</p>
                  <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-1">
                    {minSlots.map((s, i) => <p key={i} className="text-sm text-red-700">{DAY_FULL[s.day]} {formatHour(s.hour)} — <strong>{Math.round(s.value)} effective officers</strong></p>)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="border-slate-200">
            <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-slc-navy">Avg Hourly — With vs Without 12/13hr Shifts</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={hourlyChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="hour" tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number, n: string) => [`${v} eff. officers`, n === "current" ? "With 12/13hr" : "Without 12/13hr"]} />
                  <Legend formatter={v => v === "current" ? "With 12/13hr" : "Without 12/13hr"} />
                  <Area type="monotone" dataKey="current" stroke="#005695" fill="#005695" fillOpacity={0.2} strokeWidth={2} />
                  <Area type="monotone" dataKey="without13" stroke="#dc2626" fill="#dc2626" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          {perDivChart ? (
            <Card className="border-slate-200">
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-slc-navy">Avg Hourly by Division</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={perDivChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="hour" tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 11 }} />
                    <Tooltip /><Legend />
                    <Bar dataKey="Central" stackId="a" fill={DIV_COLORS.Central} />
                    <Bar dataKey="Pioneer" stackId="a" fill={DIV_COLORS.Pioneer} />
                    <Bar dataKey="Liberty" stackId="a" fill={DIV_COLORS.Liberty} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-slate-200">
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-slc-navy">{filter} — Hourly Coverage</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="hour" tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: number) => [`${v} eff. officers`]} />
                    <Bar dataKey="current" fill={filter ? DIV_COLORS[filter] : "#005695"} radius={[2, 2, 0, 0]} name="Officers" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </div>

        <Card className="border-blue-200 bg-blue-50 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-slc-navy text-sm mb-2">Configuration Rules</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-700">
              <div className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-slc-navy mt-0.5 shrink-0" /><span>Each squad has <strong>1 sergeant + {IDEAL_MIN}-{IDEAL_MAX} officers</strong> (ideal supervision ratio)</span></div>
              <div className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-slc-navy mt-0.5 shrink-0" /><span>Entire crew works the <strong>same days</strong> with their sergeant</span></div>
              <div className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-slc-navy mt-0.5 shrink-0" /><span><strong>{MAX_WEEKLY_HOURS}-hour work week</strong> max (10hr×4d = 40hr, 13hr×3d = 39hr)</span></div>
              <div className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-slc-navy mt-0.5 shrink-0" /><span>12/13hr shifts include <strong>{LUNCH_HOURS}hr lunch</strong> (staggered, reduces effective coverage)</span></div>
            </div>
          </CardContent>
        </Card>

      </div>
      <Footer />
    </div>
  );
}