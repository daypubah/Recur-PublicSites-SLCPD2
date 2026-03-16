import { useState, useMemo, useCallback, Fragment } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area,
} from "recharts";
import {
  Users, Shield, Clock, RotateCcw,
  Plus, Minus, AlertTriangle, Eye, EyeOff, Download,
  Lightbulb, ChevronDown, ChevronRight, Zap, Check, ArrowRightLeft,
} from "lucide-react";

type Division = "Central" | "Pioneer" | "Liberty";
type Watch = "Days" | "Afters" | "Graves";

interface Shift {
  id: string;
  name: string;
  division: Division;
  watch: Watch;
  officers: number;
  startHour: number;
  duration: number;
  days: boolean[];
  enabled: boolean;
}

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

const DEFAULT_SHIFTS: Shift[] = [
  { id: "A", name: "A", division: "Central", watch: "Days", officers: 8, startHour: 6, duration: 10, days: [true, false, false, false, false, true, true], enabled: true },
  { id: "B", name: "B", division: "Central", watch: "Days", officers: 7, startHour: 6, duration: 10, days: [false, true, true, false, false, false, true], enabled: true },
  { id: "C", name: "C", division: "Central", watch: "Days", officers: 7, startHour: 6, duration: 13, days: [false, true, true, true, true, false, false], enabled: true },
  { id: "FP", name: "FP", division: "Central", watch: "Days", officers: 4, startHour: 6, duration: 10, days: [true, false, false, false, false, true, true], enabled: true },
  { id: "D", name: "D", division: "Central", watch: "Afters", officers: 8, startHour: 14, duration: 10, days: [false, false, false, false, true, true, true], enabled: true },
  { id: "E", name: "E", division: "Central", watch: "Afters", officers: 7, startHour: 14, duration: 10, days: [true, true, false, false, false, false, true], enabled: true },
  { id: "F", name: "F", division: "Central", watch: "Afters", officers: 7, startHour: 13, duration: 13, days: [true, true, true, true, false, false, false], enabled: true },
  { id: "G", name: "G", division: "Central", watch: "Graves", officers: 7, startHour: 22, duration: 10, days: [true, false, false, false, false, true, true], enabled: true },
  { id: "H", name: "H", division: "Central", watch: "Graves", officers: 7, startHour: 22, duration: 10, days: [false, false, true, true, true, false, false], enabled: true },
  { id: "I", name: "I", division: "Central", watch: "Graves", officers: 7, startHour: 19, duration: 13, days: [false, true, true, true, false, false, true], enabled: true },

  { id: "J", name: "J", division: "Pioneer", watch: "Days", officers: 7, startHour: 6, duration: 10, days: [true, false, false, false, false, true, true], enabled: true },
  { id: "K", name: "K", division: "Pioneer", watch: "Days", officers: 9, startHour: 6, duration: 10, days: [false, true, true, true, false, false, false], enabled: true },
  { id: "L", name: "L", division: "Pioneer", watch: "Days", officers: 7, startHour: 6, duration: 13, days: [true, false, false, false, true, true, true], enabled: true },
  { id: "M", name: "M", division: "Pioneer", watch: "Afters", officers: 7, startHour: 14, duration: 10, days: [false, false, false, false, true, true, true], enabled: true },
  { id: "N", name: "N", division: "Pioneer", watch: "Afters", officers: 7, startHour: 14, duration: 10, days: [true, true, true, false, false, false, false], enabled: true },
  { id: "O", name: "O", division: "Pioneer", watch: "Afters", officers: 7, startHour: 13, duration: 13, days: [true, true, true, true, false, false, false], enabled: true },
  { id: "P", name: "P", division: "Pioneer", watch: "Graves", officers: 7, startHour: 22, duration: 10, days: [false, true, true, true, false, false, false], enabled: true },
  { id: "Q", name: "Q", division: "Pioneer", watch: "Graves", officers: 7, startHour: 22, duration: 10, days: [true, true, false, false, false, false, true], enabled: true },
  { id: "R", name: "R", division: "Pioneer", watch: "Graves", officers: 7, startHour: 19, duration: 13, days: [false, false, false, true, true, true, true], enabled: true },

  { id: "S", name: "S", division: "Liberty", watch: "Days", officers: 9, startHour: 6, duration: 10, days: [false, false, false, true, true, true, false], enabled: true },
  { id: "T", name: "T", division: "Liberty", watch: "Days", officers: 7, startHour: 6, duration: 10, days: [true, true, false, false, false, false, true], enabled: true },
  { id: "U", name: "U", division: "Liberty", watch: "Days", officers: 7, startHour: 6, duration: 13, days: [true, true, true, false, false, false, true], enabled: true },
  { id: "V", name: "V", division: "Liberty", watch: "Afters", officers: 9, startHour: 14, duration: 10, days: [false, false, false, true, true, true, false], enabled: true },
  { id: "W", name: "W", division: "Liberty", watch: "Afters", officers: 7, startHour: 14, duration: 10, days: [true, true, true, false, false, false, false], enabled: true },
  { id: "X", name: "X", division: "Liberty", watch: "Afters", officers: 7, startHour: 13, duration: 13, days: [true, true, true, false, false, false, true], enabled: true },
  { id: "Y", name: "Y", division: "Liberty", watch: "Graves", officers: 7, startHour: 22, duration: 10, days: [false, true, true, true, false, false, false], enabled: true },
  { id: "Z", name: "Z", division: "Liberty", watch: "Graves", officers: 7, startHour: 22, duration: 10, days: [true, false, false, false, false, true, true], enabled: true },
  { id: "#", name: "#", division: "Liberty", watch: "Graves", officers: 7, startHour: 19, duration: 13, days: [false, false, false, true, true, true, true], enabled: true },
];

function computeStaffing(shifts: Shift[], divisionFilter?: Division): number[][] {
  const grid = Array.from({ length: 24 }, () => Array(7).fill(0));
  for (const shift of shifts) {
    if (!shift.enabled) continue;
    if (divisionFilter && shift.division !== divisionFilter) continue;
    for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
      if (!shift.days[dayIdx]) continue;
      for (let h = 0; h < shift.duration; h++) {
        const hour = (shift.startHour + h) % 24;
        const dayOffset = Math.floor((shift.startHour + h) / 24);
        const actualDay = (dayIdx + dayOffset) % 7;
        grid[hour][actualDay] += shift.officers;
      }
    }
  }
  return grid;
}

function getGridStats(grid: number[][]) {
  let min = Infinity, max = 0, total = 0, count = 0;
  for (let h = 0; h < 24; h++) {
    for (let d = 0; d < 7; d++) {
      const v = grid[h][d];
      if (v < min) min = v;
      if (v > max) max = v;
      total += v;
      count++;
    }
  }
  return { min: min === Infinity ? 0 : min, max, avg: count > 0 ? total / count : 0 };
}

function getHeatColor(value: number, max: number): string {
  if (value === 0 || max === 0) return "#f8fafc";
  const ratio = value / max;
  const r = 255;
  const g = Math.round(255 - ratio * 190);
  const b = Math.round(255 - ratio * 190);
  return `rgb(${r}, ${g}, ${b})`;
}

function formatHour(h: number): string {
  if (h === 0) return "12 AM";
  if (h < 12) return `${h} AM`;
  if (h === 12) return "12 PM";
  return `${h - 12} PM`;
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  severity: "high" | "medium" | "low";
  apply: (shifts: Shift[]) => Shift[];
}

function generateRecommendations(shifts: Shift[], staffing: number[][], stats: ReturnType<typeof getGridStats>): Recommendation[] {
  const recs: Recommendation[] = [];
  const enabledShifts = shifts.filter(s => s.enabled);

  const dayTotals = Array.from({ length: 7 }, (_, d) =>
    staffing.reduce((sum, row) => sum + row[d], 0)
  );
  const maxDayTotal = Math.max(...dayTotals);
  const minDayTotal = Math.min(...dayTotals);
  const minDayIdx = dayTotals.indexOf(minDayTotal);
  const maxDayIdx = dayTotals.indexOf(maxDayTotal);

  if (maxDayTotal > 0 && (maxDayTotal - minDayTotal) / maxDayTotal > 0.2) {
    const weakDay = DAY_FULL[minDayIdx];
    const strongDay = DAY_FULL[maxDayIdx];
    const shiftsOnStrongDay = enabledShifts.filter(s => s.days[maxDayIdx]);
    const shiftsNotOnWeakDay = shiftsOnStrongDay.filter(s => !s.days[minDayIdx]);
    if (shiftsNotOnWeakDay.length > 0) {
      const candidate = shiftsNotOnWeakDay.reduce((best, s) => s.officers > best.officers ? s : best, shiftsNotOnWeakDay[0]);
      recs.push({
        id: `balance-day-${candidate.id}`,
        title: `Add ${weakDay} coverage to Shift ${candidate.name} (${candidate.division})`,
        description: `${weakDay} has the lowest total coverage (${minDayTotal} officer-hours) while ${strongDay} is the highest (${maxDayTotal}). Adding ${weakDay} to Shift ${candidate.name} would add ${candidate.officers} officers for ${candidate.duration} hours on that day.`,
        impact: `+${candidate.officers} officers on ${weakDay}`,
        severity: "high",
        apply: (prev) => prev.map(s => {
          if (s.id !== candidate.id) return s;
          const newDays = [...s.days];
          newDays[minDayIdx] = true;
          return { ...s, days: newDays };
        }),
      });
    }
  }

  const hourlyAvg = Array.from({ length: 24 }, (_, h) =>
    staffing[h].reduce((a, b) => a + b, 0) / 7
  );
  const overallAvg = hourlyAvg.reduce((a, b) => a + b, 0) / 24;

  const gapHours: number[] = [];
  for (let h = 0; h < 24; h++) {
    if (hourlyAvg[h] < overallAvg * 0.6) gapHours.push(h);
  }

  if (gapHours.length > 0) {
    const gapStart = gapHours[0];
    const gapEnd = gapHours[gapHours.length - 1];
    const avgInGap = gapHours.reduce((sum, h) => sum + hourlyAvg[h], 0) / gapHours.length;

    const disabledShifts = shifts.filter(s => !s.enabled);
    if (disabledShifts.length > 0) {
      const best = disabledShifts.reduce((b, s) => s.officers > b.officers ? s : b, disabledShifts[0]);
      recs.push({
        id: `enable-disabled-${best.id}`,
        title: `Re-enable Shift ${best.name} (${best.division}, ${best.officers} officers)`,
        description: `There is a coverage gap from ${formatHour(gapStart)} to ${formatHour(gapEnd)} averaging only ${Math.round(avgInGap)} officers. Re-enabling disabled Shift ${best.name} would help fill gaps.`,
        impact: `+${best.officers} officers during covered hours`,
        severity: "high",
        apply: (prev) => prev.map(s => s.id === best.id ? { ...s, enabled: true } : s),
      });
    }

    const shiftsNotCoveringGap = enabledShifts.filter(s => {
      const coveredHours = new Set<number>();
      for (let h = 0; h < s.duration; h++) coveredHours.add((s.startHour + h) % 24);
      return !gapHours.some(gh => coveredHours.has(gh));
    });

    if (shiftsNotCoveringGap.length > 0) {
      const candidate = shiftsNotCoveringGap.reduce((b, s) => s.officers > b.officers ? s : b, shiftsNotCoveringGap[0]);
      recs.push({
        id: `shift-start-${candidate.id}`,
        title: `Move Shift ${candidate.name} start to ${formatHour(gapStart)} to cover gap`,
        description: `Shift ${candidate.name} (${candidate.division}, ${candidate.watch}) currently starts at ${formatHour(candidate.startHour)} and misses the low-coverage window from ${formatHour(gapStart)}-${formatHour(gapEnd)}. Moving the start time could improve coverage during the weakest period.`,
        impact: `Covers gap at ${formatHour(gapStart)}-${formatHour(gapEnd)}`,
        severity: "medium",
        apply: (prev) => prev.map(s => s.id === candidate.id ? { ...s, startHour: gapStart } : s),
      });
    }
  }

  const peakHours: number[] = [];
  for (let h = 0; h < 24; h++) {
    if (hourlyAvg[h] > overallAvg * 1.5) peakHours.push(h);
  }

  if (peakHours.length >= 2 && gapHours.length >= 1) {
    const peakStart = peakHours[0];
    const peakAvg = peakHours.reduce((sum, h) => sum + hourlyAvg[h], 0) / peakHours.length;
    const surplus = Math.round(peakAvg - overallAvg);

    const shiftsInPeak = enabledShifts.filter(s => {
      for (let h = 0; h < s.duration; h++) {
        if (peakHours.includes((s.startHour + h) % 24)) return true;
      }
      return false;
    });
    const ten_hr_peak = shiftsInPeak.filter(s => s.duration === 10);

    if (ten_hr_peak.length > 0 && surplus > 5) {
      const candidate = ten_hr_peak.reduce((b, s) => s.officers > b.officers ? s : b, ten_hr_peak[0]);
      recs.push({
        id: `stagger-${candidate.id}`,
        title: `Stagger Shift ${candidate.name} start by 2 hours to reduce peak overlap`,
        description: `Hours ${formatHour(peakHours[0])}-${formatHour(peakHours[peakHours.length - 1])} have ~${Math.round(peakAvg)} officers (${surplus} above average). Staggering Shift ${candidate.name} by 2 hours would spread coverage more evenly and reduce excessive overlap during transition periods.`,
        impact: `Reduces peak overlap by ~${candidate.officers} officers`,
        severity: "medium",
        apply: (prev) => prev.map(s => s.id === candidate.id ? { ...s, startHour: (s.startHour + 2) % 24 } : s),
      });
    }
  }

  for (const div of ["Central", "Pioneer", "Liberty"] as Division[]) {
    const divShifts = enabledShifts.filter(s => s.division === div);
    const divStaffing = computeStaffing(shifts, div);
    const divHourlyAvg = Array.from({ length: 24 }, (_, h) =>
      divStaffing[h].reduce((a, b) => a + b, 0) / 7
    );
    const divMin = Math.min(...divHourlyAvg);
    const divMax = Math.max(...divHourlyAvg);

    if (divMax > 0 && divMin < divMax * 0.3 && divMin < 5) {
      const minHour = divHourlyAvg.indexOf(divMin);
      recs.push({
        id: `div-gap-${div}`,
        title: `${div} Division: Critical gap at ${formatHour(minHour)} (${Math.round(divMin)} officers avg)`,
        description: `${div} drops to only ~${Math.round(divMin)} officers at ${formatHour(minHour)} while peaking at ~${Math.round(divMax)}. Consider extending a 10-hour shift to 13 hours or adding an officer to a shift covering this window.`,
        impact: `Address ${div} coverage gap`,
        severity: divMin < 3 ? "high" : "medium",
        apply: (prev) => {
          const divTenHr = prev.filter(s => s.division === div && s.duration === 10 && s.enabled);
          if (divTenHr.length === 0) return prev;
          let bestCandidate = divTenHr[0];
          let bestOverlap = -1;
          for (const s of divTenHr) {
            const end = (s.startHour + s.duration) % 24;
            const dist = (minHour - end + 24) % 24;
            if (dist < 4 && dist > bestOverlap) {
              bestOverlap = dist;
              bestCandidate = s;
            }
          }
          if (bestOverlap >= 0) {
            return prev.map(s => s.id === bestCandidate.id ? { ...s, duration: 13 } : s);
          }
          const closest = divTenHr.reduce((b, s) => {
            const d = Math.abs(((s.startHour + s.duration / 2 + 12) % 24) - ((minHour + 12) % 24));
            const bd = Math.abs(((b.startHour + b.duration / 2 + 12) % 24) - ((minHour + 12) % 24));
            return d < bd ? s : b;
          }, divTenHr[0]);
          return prev.map(s => s.id === closest.id ? { ...s, duration: 13 } : s);
        },
      });
    }
  }

  const centralCount = enabledShifts.filter(s => s.division === "Central").reduce((sum, s) => sum + s.officers, 0);
  const pioneerCount = enabledShifts.filter(s => s.division === "Pioneer").reduce((sum, s) => sum + s.officers, 0);
  const libertyCount = enabledShifts.filter(s => s.division === "Liberty").reduce((sum, s) => sum + s.officers, 0);
  const divCounts = [
    { div: "Central" as Division, count: centralCount },
    { div: "Pioneer" as Division, count: pioneerCount },
    { div: "Liberty" as Division, count: libertyCount },
  ];
  const maxDiv = divCounts.reduce((b, d) => d.count > b.count ? d : b, divCounts[0]);
  const minDiv = divCounts.reduce((b, d) => d.count < b.count ? d : b, divCounts[0]);

  if (maxDiv.count > 0 && (maxDiv.count - minDiv.count) > 5) {
    const largestShiftInMax = enabledShifts
      .filter(s => s.division === maxDiv.div)
      .reduce((b, s) => s.officers > b.officers ? s : b, enabledShifts.filter(s => s.division === maxDiv.div)[0]);
    if (largestShiftInMax) {
      recs.push({
        id: `rebalance-div`,
        title: `Rebalance: Move 1 officer from ${maxDiv.div} to ${minDiv.div}`,
        description: `${maxDiv.div} has ${maxDiv.count} officers while ${minDiv.div} has only ${minDiv.count} (difference of ${maxDiv.count - minDiv.count}). Consider transferring 1 officer from Shift ${largestShiftInMax.name} (${maxDiv.div}) to a ${minDiv.div} shift.`,
        impact: `More even division balance`,
        severity: "low",
        apply: (prev) => {
          const updated = prev.map(s => {
            if (s.id === largestShiftInMax.id) return { ...s, officers: s.officers - 1 };
            return s;
          });
          const smallestInMin = enabledShifts
            .filter(s => s.division === minDiv.div)
            .reduce((b, s) => s.officers < b.officers ? s : b, enabledShifts.filter(s => s.division === minDiv.div)[0]);
          if (smallestInMin) {
            return updated.map(s => s.id === smallestInMin.id ? { ...s, officers: s.officers + 1 } : s);
          }
          return updated;
        },
      });
    }
  }

  const thirteenHrShifts = enabledShifts.filter(s => s.duration === 13);
  if (thirteenHrShifts.length > 0) {
    for (const s13 of thirteenHrShifts) {
      const workDays = s13.days.filter(Boolean).length;
      if (workDays > 4) {
        recs.push({
          id: `reduce-days-${s13.id}`,
          title: `Reduce work days for 13hr Shift ${s13.name} (${s13.division})`,
          description: `Shift ${s13.name} works ${workDays} days at 13 hours each (${workDays * 13} hours/week). This is very high and may cause fatigue. Consider reducing to 3-4 days.`,
          impact: `Reduce overtime / fatigue risk`,
          severity: "medium",
          apply: (prev) => prev.map(s => {
            if (s.id !== s13.id) return s;
            const newDays = [...s.days];
            let activeDays = newDays.reduce((count, d) => count + (d ? 1 : 0), 0);
            for (let i = 6; i >= 0 && activeDays > 4; i--) {
              if (newDays[i]) { newDays[i] = false; activeDays--; }
            }
            return { ...s, days: newDays };
          }),
        });
      }
    }
  }

  return recs;
}

function exportAnalysis(shifts: Shift[], staffing: number[][], stats: ReturnType<typeof getGridStats>, without13: number[][], stats13: ReturnType<typeof getGridStats>) {
  const lines: string[] = [];
  lines.push("# SLCPD 13-Hour Shift Analysis Report");
  lines.push(`Generated: ${new Date().toLocaleString()}`);
  lines.push("");

  const totalOfficers = shifts.filter(s => s.enabled).reduce((sum, s) => sum + s.officers, 0);
  const on13 = shifts.filter(s => s.enabled && s.duration === 13).reduce((sum, s) => sum + s.officers, 0);
  lines.push("## Summary");
  lines.push(`- Total Officers: ${totalOfficers}`);
  lines.push(`- Officers on 13-Hour Shifts: ${on13} (${Math.round(on13/totalOfficers*100)}%)`);
  lines.push(`- Peak Staffing: ${stats.max} officers`);
  lines.push(`- Minimum Staffing: ${stats.min} officers`);
  lines.push(`- Average Staffing: ${Math.round(stats.avg)} officers`);
  lines.push("");

  lines.push("## 13-Hour Shift Impact");
  lines.push(`- Without 13-Hour Shifts → Min: ${stats13.min}, Max: ${stats13.max}, Avg: ${Math.round(stats13.avg)}`);
  lines.push(`- Coverage Improvement from 13-Hour Shifts: +${Math.round(stats.avg - stats13.avg)} avg officers/hour`);
  lines.push("");

  lines.push("## Staffing Heatmap (Officers on Duty)");
  lines.push("");
  const header = "| Hour | " + DAY_FULL.map(d => d.substring(0, 3)).join(" | ") + " |";
  lines.push(header);
  lines.push("|------|" + DAY_FULL.map(() => "---").join("|") + "|");
  for (let h = 0; h < 24; h++) {
    lines.push(`| ${h.toString().padStart(2, '0')}:00 | ${staffing[h].join(" | ")} |`);
  }
  lines.push("");

  lines.push("## Shift Configurations");
  for (const div of ["Central", "Pioneer", "Liberty"] as Division[]) {
    lines.push(`\n### ${div} Division`);
    const divShifts = shifts.filter(s => s.division === div);
    for (const s of divShifts) {
      const days = s.days.map((d, i) => d ? DAY_LABELS[i] : null).filter(Boolean).join("/");
      const endHour = (s.startHour + s.duration) % 24;
      lines.push(`- **${s.name}** (${s.watch}): ${s.officers} officers, ${s.duration}hr, ${formatHour(s.startHour)}-${formatHour(endHour)}, ${days} ${!s.enabled ? '[DISABLED]' : ''}`);
    }
  }

  const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `SLCPD_Shift_Analysis_${new Date().toISOString().split('T')[0]}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ShiftAnalysis() {
  const [shifts, setShifts] = useState<Shift[]>(() => DEFAULT_SHIFTS.map(s => ({ ...s, days: [...s.days] })));
  const [divisionFilter, setDivisionFilter] = useState<"all" | Division>("all");
  const [showThirteenOnly, setShowThirteenOnly] = useState(false);

  const filter = divisionFilter === "all" ? undefined : divisionFilter;

  const staffing = useMemo(() => computeStaffing(shifts, filter), [shifts, filter]);
  const stats = useMemo(() => getGridStats(staffing), [staffing]);

  const without13Staffing = useMemo(() => {
    const modified = shifts.map(s => s.duration === 13 ? { ...s, enabled: false } : s);
    return computeStaffing(modified, filter);
  }, [shifts, filter]);
  const without13Stats = useMemo(() => getGridStats(without13Staffing), [without13Staffing]);

  const totalOfficers = useMemo(() =>
    shifts.filter(s => s.enabled && (!filter || s.division === filter)).reduce((sum, s) => sum + s.officers, 0),
  [shifts, filter]);

  const thirteenHourCount = useMemo(() =>
    shifts.filter(s => s.duration === 13 && s.enabled && (!filter || s.division === filter)).reduce((sum, s) => sum + s.officers, 0),
  [shifts, filter]);

  const updateShift = useCallback((id: string, updates: Partial<Shift>) => {
    setShifts(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const toggleAllThirteen = useCallback(() => {
    setShifts(prev => {
      const anyEnabled = prev.some(s => s.duration === 13 && s.enabled);
      return prev.map(s => s.duration === 13 ? { ...s, enabled: !anyEnabled } : s);
    });
  }, []);

  const resetToDefaults = useCallback(() => {
    setShifts(DEFAULT_SHIFTS.map(s => ({ ...s, days: [...s.days] })));
  }, []);

  const displayShifts = useMemo(() => {
    let filtered = shifts;
    if (filter) filtered = filtered.filter(s => s.division === filter);
    if (showThirteenOnly) filtered = filtered.filter(s => s.duration === 13);
    return filtered;
  }, [shifts, filter, showThirteenOnly]);

  const hourlyChartData = useMemo(() =>
    Array.from({ length: 24 }, (_, h) => {
      const vals = staffing[h];
      const avg = vals.reduce((a, b) => a + b, 0) / 7;
      const w13vals = without13Staffing[h];
      const w13avg = w13vals.reduce((a, b) => a + b, 0) / 7;
      return {
        hour: `${h.toString().padStart(2, '0')}`,
        current: Math.round(avg * 10) / 10,
        without13: Math.round(w13avg * 10) / 10,
        bonus: Math.round((avg - w13avg) * 10) / 10,
      };
    }),
  [staffing, without13Staffing]);

  const perDivisionChart = useMemo(() => {
    if (filter) return null;
    return Array.from({ length: 24 }, (_, h) => {
      const central = computeStaffing(shifts, "Central")[h].reduce((a, b) => a + b, 0) / 7;
      const pioneer = computeStaffing(shifts, "Pioneer")[h].reduce((a, b) => a + b, 0) / 7;
      const liberty = computeStaffing(shifts, "Liberty")[h].reduce((a, b) => a + b, 0) / 7;
      return {
        hour: `${h.toString().padStart(2, '0')}`,
        Central: Math.round(central * 10) / 10,
        Pioneer: Math.round(pioneer * 10) / 10,
        Liberty: Math.round(liberty * 10) / 10,
      };
    });
  }, [shifts, filter]);

  const minStaffingSlots = useMemo(() => {
    const slots: { hour: number; day: number; value: number }[] = [];
    for (let h = 0; h < 24; h++) {
      for (let d = 0; d < 7; d++) {
        slots.push({ hour: h, day: d, value: staffing[h][d] });
      }
    }
    slots.sort((a, b) => a.value - b.value);
    return slots.slice(0, 5);
  }, [staffing]);

  const thirteenAnyEnabled = shifts.some(s => s.duration === 13 && s.enabled);

  const [recsOpen, setRecsOpen] = useState(false);
  const [appliedRecs, setAppliedRecs] = useState<Set<string>>(new Set());

  const recommendations = useMemo(() =>
    generateRecommendations(shifts, staffing, stats),
  [shifts, staffing, stats]);

  const applyRecommendation = useCallback((rec: Recommendation) => {
    setShifts(prev => rec.apply(prev));
    setAppliedRecs(prev => new Set(prev).add(rec.id));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="max-w-[1400px] mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slc-navy flex items-center gap-2" data-testid="text-shift-title">
            <Shield className="w-6 h-6" /> 13-Hour Shift Analysis
          </h1>
          <p className="text-slate-600 mt-1 max-w-3xl">
            Interactive planning tool for analyzing shift configurations across Central, Pioneer, and Liberty divisions.
            Adjust officer counts, shift durations, start times, and work days below to see real-time effects on citywide staffing coverage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex gap-1 bg-white border border-slate-200 rounded-lg p-1">
            {(["all", "Central", "Pioneer", "Liberty"] as const).map(div => (
              <Button
                key={div}
                size="sm"
                variant={divisionFilter === div ? "default" : "ghost"}
                className={divisionFilter === div ? "bg-slc-navy hover:bg-slc-navy/90" : ""}
                onClick={() => setDivisionFilter(div)}
                data-testid={`button-filter-${div.toLowerCase()}`}
              >
                {div === "all" ? "All Divisions" : div}
              </Button>
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={toggleAllThirteen}
            className={`gap-1.5 ${!thirteenAnyEnabled ? 'border-red-300 bg-red-50 text-red-700' : ''}`}
            data-testid="button-toggle-13hr"
          >
            {thirteenAnyEnabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {thirteenAnyEnabled ? "Disable All 13-Hour" : "Enable All 13-Hour"}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowThirteenOnly(!showThirteenOnly)}
            className={showThirteenOnly ? "bg-amber-50 border-amber-300" : ""}
            data-testid="button-show-13-only"
          >
            {showThirteenOnly ? "Show All Shifts" : "Show 13hr Only"}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={resetToDefaults}
            className="gap-1.5"
            data-testid="button-reset"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => exportAnalysis(shifts, staffing, stats, without13Staffing, without13Stats)}
            className="gap-1.5"
            data-testid="button-export"
          >
            <Download className="w-3 h-3" /> Export Report
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          <Card className="border-slate-200">
            <CardContent className="p-3">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Total Officers</p>
              <p className="text-xl font-bold text-slc-navy" data-testid="text-total-officers">{totalOfficers}</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-3">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">On 13-Hour</p>
              <p className="text-xl font-bold text-amber-600" data-testid="text-13hr-officers">
                {thirteenHourCount}
                <span className="text-xs font-normal text-slate-500 ml-1">({totalOfficers > 0 ? Math.round(thirteenHourCount / totalOfficers * 100) : 0}%)</span>
              </p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-3">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Peak Staffing</p>
              <p className="text-xl font-bold text-green-700" data-testid="text-peak-staffing">{stats.max}</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-3">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Min Staffing</p>
              <p className="text-xl font-bold text-red-700" data-testid="text-min-staffing">{stats.min}</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-3">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Avg Staffing</p>
              <p className="text-xl font-bold text-slate-700" data-testid="text-avg-staffing">{Math.round(stats.avg)}</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-3">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">13hr Bonus Avg</p>
              <p className="text-xl font-bold text-emerald-600" data-testid="text-13hr-bonus">
                +{Math.round(stats.avg - without13Stats.avg)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className={`mb-6 transition-colors ${recsOpen ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200'}`}>
          <button
            onClick={() => { setRecsOpen(!recsOpen); setAppliedRecs(new Set()); }}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-amber-50/50 rounded-t-lg transition-colors"
            data-testid="button-toggle-recs"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <span className="font-semibold text-slc-navy text-sm">Efficiency Recommendations</span>
              {recommendations.length > 0 && (
                <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                  {recommendations.length} suggestion{recommendations.length !== 1 ? 's' : ''}
                </span>
              )}
              {recommendations.length === 0 && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">
                  No issues found
                </span>
              )}
            </div>
            {recsOpen ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
          </button>

          {recsOpen && (
            <CardContent className="pt-0 pb-4 px-4">
              {recommendations.length === 0 ? (
                <div className="flex items-center gap-2 text-green-700 text-sm py-2">
                  <Check className="w-4 h-4" />
                  <span>Current configuration looks well-balanced. No immediate improvements identified.</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">
                    Based on your current shift configuration, here are suggested changes to improve coverage balance.
                    Click "Apply" to make a change — you'll see the heatmap and charts update instantly.
                  </p>
                  {recommendations.map(rec => {
                    const isApplied = appliedRecs.has(rec.id);
                    return (
                      <div
                        key={rec.id}
                        className={`rounded-lg border p-3 transition-all ${
                          isApplied
                            ? 'border-green-200 bg-green-50'
                            : rec.severity === 'high'
                              ? 'border-red-200 bg-red-50/50'
                              : rec.severity === 'medium'
                                ? 'border-amber-200 bg-amber-50/50'
                                : 'border-slate-200 bg-white'
                        }`}
                        data-testid={`rec-${rec.id}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                                rec.severity === 'high' ? 'bg-red-100 text-red-700' :
                                rec.severity === 'medium' ? 'bg-amber-100 text-amber-700' :
                                'bg-slate-100 text-slate-600'
                              }`}>
                                {rec.severity}
                              </span>
                              <h4 className="font-semibold text-sm text-slate-800">{rec.title}</h4>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{rec.description}</p>
                            <p className="text-xs font-medium text-emerald-700 mt-1 flex items-center gap-1">
                              <Zap className="w-3 h-3" /> {rec.impact}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant={isApplied ? "outline" : "default"}
                            className={`shrink-0 gap-1 text-xs ${
                              isApplied
                                ? 'border-green-300 text-green-700 bg-green-50 cursor-default'
                                : 'bg-slc-navy hover:bg-slc-navy/90'
                            }`}
                            onClick={() => !isApplied && applyRecommendation(rec)}
                            disabled={isApplied}
                            data-testid={`button-apply-${rec.id}`}
                          >
                            {isApplied ? (
                              <><Check className="w-3 h-3" /> Applied</>
                            ) : (
                              <><ArrowRightLeft className="w-3 h-3" /> Apply</>
                            )}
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
              <Clock className="w-4 h-4" /> Shift Configuration
              <span className="text-xs font-normal text-slate-500">
                — adjust officers, duration, start times, and work days; changes update coverage instantly
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-3 py-2 text-left font-medium text-slate-600 w-12">Shift</th>
                    {!filter && <th className="px-3 py-2 text-left font-medium text-slate-600">Division</th>}
                    <th className="px-3 py-2 text-left font-medium text-slate-600">Watch</th>
                    <th className="px-3 py-2 text-center font-medium text-slate-600">Officers</th>
                    <th className="px-3 py-2 text-center font-medium text-slate-600">Hrs</th>
                    <th className="px-3 py-2 text-center font-medium text-slate-600">Start</th>
                    {DAY_LABELS.map(d => (
                      <th key={d} className="px-0.5 py-2 text-center font-medium text-slate-600 w-8">{d}</th>
                    ))}
                    <th className="px-2 py-2 text-center font-medium text-slate-600 w-10">On</th>
                  </tr>
                </thead>
                <tbody>
                  {displayShifts.map((shift, idx) => {
                    const prev = idx > 0 ? displayShifts[idx - 1] : null;
                    const showDivider = prev && (prev.division !== shift.division || prev.watch !== shift.watch);

                    return (
                      <Fragment key={shift.id}>
                        {showDivider && (
                          <tr><td colSpan={20} className="h-px bg-slate-300" /></tr>
                        )}
                        <tr className={`border-b border-slate-100 transition-opacity ${!shift.enabled ? 'opacity-30' : ''} ${shift.duration === 13 ? 'bg-amber-50/60' : ''}`}>
                          <td className="px-3 py-1 font-mono font-bold text-slc-navy">{shift.name}</td>
                          {!filter && <td className="px-3 py-1 text-xs text-slate-600">{shift.division}</td>}
                          <td className="px-3 py-1">
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${WATCH_COLORS[shift.watch]}`}>
                              {shift.watch}
                            </span>
                          </td>
                          <td className="px-3 py-1">
                            <div className="flex items-center justify-center gap-0.5">
                              <button
                                className="w-5 h-5 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center"
                                onClick={() => updateShift(shift.id, { officers: Math.max(0, shift.officers - 1) })}
                                data-testid={`button-decrease-${shift.id}`}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center font-bold text-sm">{shift.officers}</span>
                              <button
                                className="w-5 h-5 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center"
                                onClick={() => updateShift(shift.id, { officers: shift.officers + 1 })}
                                data-testid={`button-increase-${shift.id}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                          <td className="px-2 py-1 text-center">
                            <select
                              value={shift.duration}
                              onChange={(e) => updateShift(shift.id, { duration: parseInt(e.target.value) })}
                              className={`text-xs px-1 py-0.5 rounded border cursor-pointer ${shift.duration === 13 ? 'border-amber-400 bg-amber-100 font-bold text-amber-800' : 'border-slate-300'}`}
                              data-testid={`select-duration-${shift.id}`}
                            >
                              <option value={8}>8</option>
                              <option value={10}>10</option>
                              <option value={12}>12</option>
                              <option value={13}>13</option>
                            </select>
                          </td>
                          <td className="px-2 py-1 text-center">
                            <select
                              value={shift.startHour}
                              onChange={(e) => updateShift(shift.id, { startHour: parseInt(e.target.value) })}
                              className="text-xs px-1 py-0.5 rounded border border-slate-300 cursor-pointer"
                              data-testid={`select-start-${shift.id}`}
                            >
                              {Array.from({ length: 24 }, (_, h) => (
                                <option key={h} value={h}>{formatHour(h)}</option>
                              ))}
                            </select>
                          </td>
                          {DAY_LABELS.map((_, dayIdx) => (
                            <td key={dayIdx} className="px-0 py-1 text-center">
                              <input
                                type="checkbox"
                                checked={shift.days[dayIdx]}
                                onChange={() => {
                                  const newDays = [...shift.days];
                                  newDays[dayIdx] = !newDays[dayIdx];
                                  updateShift(shift.id, { days: newDays });
                                }}
                                className="w-3.5 h-3.5 accent-slc-navy cursor-pointer"
                                data-testid={`checkbox-day-${shift.id}-${dayIdx}`}
                              />
                            </td>
                          ))}
                          <td className="px-2 py-1 text-center">
                            <input
                              type="checkbox"
                              checked={shift.enabled}
                              onChange={() => updateShift(shift.id, { enabled: !shift.enabled })}
                              className="w-3.5 h-3.5 accent-green-600 cursor-pointer"
                              data-testid={`checkbox-enabled-${shift.id}`}
                            />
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

        <Card className="border-slate-200 mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slc-navy flex items-center gap-2">
              <Users className="w-4 h-4" /> Staffing Coverage Heatmap
              <span className="text-xs font-normal text-slate-500">
                — officers on duty by hour and day of week {filter ? `(${filter} only)` : '(all divisions)'}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse" data-testid="table-heatmap">
                <thead>
                  <tr>
                    <th className="px-2 py-1.5 text-left font-medium text-slate-600 border-b border-slate-200 w-20">Hour</th>
                    {DAY_FULL.map((d, i) => (
                      <th key={i} className="px-2 py-1.5 text-center font-medium text-slate-600 border-b border-slate-200 min-w-[70px]">
                        {d.substring(0, 3)}
                      </th>
                    ))}
                    <th className="px-2 py-1.5 text-center font-medium text-slate-600 border-b border-slate-200 min-w-[50px]">Avg</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 24 }, (_, h) => {
                    const rowValues = staffing[h];
                    const rowAvg = rowValues.reduce((a, b) => a + b, 0) / 7;
                    return (
                      <tr key={h}>
                        <td className="px-2 py-1 font-mono text-xs text-slate-600 border-r border-slate-200 whitespace-nowrap">
                          {formatHour(h)}
                        </td>
                        {rowValues.map((val, d) => (
                          <td
                            key={d}
                            className="px-2 py-1 text-center font-bold text-xs border border-slate-100"
                            style={{
                              backgroundColor: getHeatColor(val, stats.max),
                              color: val > stats.max * 0.65 ? '#fff' : '#1e293b',
                            }}
                            data-testid={`cell-staffing-${h}-${d}`}
                          >
                            {val}
                          </td>
                        ))}
                        <td className="px-2 py-1 text-center text-xs font-semibold text-slate-700 bg-slate-50 border-l border-slate-200">
                          {Math.round(rowAvg)}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="border-t-2 border-slate-300 bg-slate-50">
                    <td className="px-2 py-1.5 font-semibold text-xs text-slate-700">Daily Avg</td>
                    {Array.from({ length: 7 }, (_, d) => {
                      const dayAvg = staffing.reduce((sum, row) => sum + row[d], 0) / 24;
                      return (
                        <td key={d} className="px-2 py-1.5 text-center font-bold text-xs text-slate-700">
                          {Math.round(dayAvg)}
                        </td>
                      );
                    })}
                    <td className="px-2 py-1.5 text-center font-bold text-xs text-slc-navy">
                      {Math.round(stats.avg)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {minStaffingSlots.length > 0 && minStaffingSlots[0].value < stats.avg * 0.7 && (
          <Card className="border-red-200 bg-red-50 mb-6">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-red-800 text-sm">Lowest Staffing Windows</p>
                  <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-1">
                    {minStaffingSlots.map((slot, i) => (
                      <p key={i} className="text-sm text-red-700">
                        {DAY_FULL[slot.day]} {formatHour(slot.hour)} — <strong>{slot.value} officers</strong>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-slc-navy">
                Average Hourly Staffing — With vs Without 13-Hour Shifts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={hourlyChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      `${value} officers`,
                      name === "current" ? "With 13hr" : name === "without13" ? "Without 13hr" : "13hr Bonus"
                    ]}
                  />
                  <Legend formatter={(value) => value === "current" ? "With 13hr" : value === "without13" ? "Without 13hr" : "13hr Bonus"} />
                  <Area type="monotone" dataKey="current" stroke="#005695" fill="#005695" fillOpacity={0.2} strokeWidth={2} />
                  <Area type="monotone" dataKey="without13" stroke="#dc2626" fill="#dc2626" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {perDivisionChart ? (
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-slc-navy">
                  Average Hourly Staffing by Division
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={perDivisionChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Central" stackId="a" fill={DIV_COLORS.Central} />
                    <Bar dataKey="Pioneer" stackId="a" fill={DIV_COLORS.Pioneer} />
                    <Bar dataKey="Liberty" stackId="a" fill={DIV_COLORS.Liberty} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-slc-navy">
                  {filter} Division — Hourly Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value: number) => [`${value} officers`]} />
                    <Bar dataKey="current" fill={filter ? DIV_COLORS[filter] : "#005695"} radius={[2, 2, 0, 0]} name="Officers" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </div>

        <Card className="border-blue-200 bg-blue-50 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-slc-navy text-sm mb-2">13-Hour Shift Impact Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-slate-600 font-medium">Coverage Improvement</p>
                <p className="text-slate-800">
                  The 13-hour shifts add an average of <strong className="text-emerald-700">+{Math.round(stats.avg - without13Stats.avg)} officers/hour</strong> across
                  all hours compared to running only 10-hour shifts.
                </p>
              </div>
              <div>
                <p className="text-slate-600 font-medium">Minimum Staffing Change</p>
                <p className="text-slate-800">
                  Minimum staffing {stats.min > without13Stats.min ? 'improves' : 'stays at'}{' '}
                  <strong className={stats.min > without13Stats.min ? 'text-emerald-700' : 'text-slate-700'}>
                    {without13Stats.min} → {stats.min} officers
                  </strong>
                  {' '}with 13-hour shifts enabled.
                </p>
              </div>
              <div>
                <p className="text-slate-600 font-medium">Peak Overlap</p>
                <p className="text-slate-800">
                  Peak staffing reaches <strong>{stats.max} officers</strong> (vs {without13Stats.max} without 13hr),
                  providing <strong className="text-emerald-700">+{stats.max - without13Stats.max}</strong> additional officers during peak hours.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}