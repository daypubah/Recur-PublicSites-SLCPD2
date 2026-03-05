import * as fs from "fs";
import * as path from "path";

interface CsvRow {
  category: string;
  type: string;
  unit: string;
  count: number;
  date: Date;
  dateStr: string;
  location: string;
}

export interface WeeklyTrendPoint {
  weekStart: string;
  callsForService: number;
  onView: number;
  propertyCrimes: number;
  violentCrimes: number;
  otherCrimes: number;
  gunsSeized: number;
  stolenVehiclesRecovered: number;
}

export interface YearCategoryData {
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

export interface DrugTrendPoint {
  month: string;
  cocaine: number;
  fentanyl: number;
  heroin: number;
  methamphetamine: number;
  opium: number;
  other: number;
}

export interface ArrestTrendPoint {
  month: string;
  arresteeCount: number;
  jailBookings: number;
  misdemeanorCitations: number;
}

export interface SummaryStats {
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

export interface CampingData {
  ytdByYear: { year: number; camping: number; panhandling: number }[];
  monthOverMonth: { month: string; camping: number; panhandling: number }[];
  byLocation: { area: string; camping: number; panhandling: number }[];
  bySeverity: { severity: string; count: number }[];
  totalCamping: number;
  totalPanhandling: number;
}

interface CampingCsvRow {
  offenseDate: Date;
  chargeType: string;
  location: string;
  severity: string;
  area: string;
}

let campingCsvData: CampingCsvRow[] = [];

let csvData: CsvRow[] = [];

function parseDate(dateStr: string): Date | null {
  const parts = dateStr.split("/");
  if (parts.length !== 3) return null;
  const month = parseInt(parts[0], 10);
  const day = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);
  if (isNaN(month) || isNaN(day) || isNaN(year)) return null;
  if (year > 2026 || year < 2018) return null;
  return new Date(year, month - 1, day);
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

export function loadCsvData(): void {
  const csvPath = path.join(process.cwd(), "attached_assets", "Weekly_Report_Data_from_2022-Present_1772570218955.csv");
  if (!fs.existsSync(csvPath)) {
    console.error("CSV file not found:", csvPath);
    return;
  }
  const raw = fs.readFileSync(csvPath, "utf-8");
  const lines = raw.split("\n").filter(l => l.trim().length > 0);
  if (lines.length < 2) return;

  const rows: CsvRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i]);
    if (fields.length < 6) continue;
    const date = parseDate(fields[4]);
    if (!date) continue;
    const count = parseFloat(fields[3]);
    if (isNaN(count)) continue;
    rows.push({
      category: fields[0],
      type: fields[1],
      unit: fields[2],
      count,
      date,
      dateStr: fields[4],
      location: fields[5],
    });
  }
  csvData = rows;
  console.log(`Loaded ${csvData.length} CSV records (${new Set(csvData.map(r => r.category)).size} categories)`);

  loadCampingCsvData();
}

function loadCampingCsvData(): void {
  const csvPath = path.join(process.cwd(), "attached_assets", "Camping_Data_from_2022-March3_2026_1772742297908.csv");
  if (!fs.existsSync(csvPath)) {
    console.error("Camping CSV file not found:", csvPath);
    return;
  }
  const raw = fs.readFileSync(csvPath, "utf-8");
  const lines = raw.split("\n").filter(l => l.trim().length > 0);
  if (lines.length < 2) return;

  const rows: CampingCsvRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i]);
    if (fields.length < 14) continue;
    const dateStr = fields[1];
    if (!dateStr || dateStr === "offense_date") continue;
    const parts = dateStr.split("-");
    if (parts.length !== 3) continue;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const day = parseInt(parts[2], 10);
    if (isNaN(year) || isNaN(month) || isNaN(day)) continue;
    const offenseDate = new Date(year, month - 1, day);
    const chargeType = fields[13]?.trim() || "Unknown";
    if (chargeType !== "Camping" && chargeType !== "Panhandling") continue;
    const severity = fields[6]?.trim() || "Unknown";
    const area = fields[12]?.trim() || "Other";
    const location = fields[10]?.trim() || "";
    rows.push({ offenseDate, chargeType, location, severity, area });
  }
  campingCsvData = rows;
  console.log(`Loaded ${campingCsvData.length} camping/panhandling records`);
}

function filterCampingByDateRange(rows: CampingCsvRow[], startDate?: string, endDate?: string): CampingCsvRow[] {
  let filtered = rows;
  if (startDate) {
    const start = new Date(startDate);
    filtered = filtered.filter(r => r.offenseDate >= start);
  }
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    filtered = filtered.filter(r => r.offenseDate <= end);
  }
  return filtered;
}

function filterByDateRange(rows: CsvRow[], startDate?: string, endDate?: string): CsvRow[] {
  let filtered = rows;
  if (startDate) {
    const start = new Date(startDate);
    filtered = filtered.filter(r => r.date >= start);
  }
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    filtered = filtered.filter(r => r.date <= end);
  }
  return filtered;
}

function getWeekStart(date: Date): string {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear().toString().slice(-2)}`;
}

function getMonthKey(date: Date): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function getByCategory(rows: CsvRow[], category: string, type: string): CsvRow[] {
  return rows.filter(r => r.category === category && r.type === type);
}

function sumCounts(rows: CsvRow[]): number {
  return rows.reduce((sum, r) => sum + r.count, 0);
}

export function getWeeklyTrends(startDate?: string, endDate?: string): WeeklyTrendPoint[] {
  const filtered = filterByDateRange(csvData, startDate, endDate);
  const weekMap = new Map<string, { date: Date; cfs: number; onView: number; prop: number; viol: number; other: number; guns: number; stolen: number }>();

  for (const row of filtered) {
    const weekKey = getWeekStart(row.date);
    if (!weekMap.has(weekKey)) {
      const d = new Date(row.date);
      const day = d.getDay();
      d.setDate(d.getDate() - day);
      weekMap.set(weekKey, { date: d, cfs: 0, onView: 0, prop: 0, viol: 0, other: 0, guns: 0, stolen: 0 });
    }
    const w = weekMap.get(weekKey)!;
    if (row.category === "CAD" && row.type === "Call For Service") w.cfs += row.count;
    else if (row.category === "CAD" && row.type === "OnView") w.onView += row.count;
    else if (row.category === "Index crimes" && row.type === "Property") w.prop += row.count;
    else if (row.category === "Index crimes" && row.type === "Violent") w.viol += row.count;
    else if (row.category === "Index crimes" && row.type === "Other") w.other += row.count;
    else if (row.category === "Guns") w.guns += row.count;
    else if (row.category === "Stolen vehicles") w.stolen += row.count;
  }

  return Array.from(weekMap.entries())
    .sort((a, b) => a[1].date.getTime() - b[1].date.getTime())
    .map(([weekStart, d]) => ({
      weekStart,
      callsForService: Math.round(d.cfs),
      onView: Math.round(d.onView),
      propertyCrimes: Math.round(d.prop),
      violentCrimes: Math.round(d.viol),
      otherCrimes: Math.round(d.other),
      gunsSeized: Math.round(d.guns),
      stolenVehiclesRecovered: Math.round(d.stolen),
    }));
}

export function getYearOverYearComparison(): YearCategoryData[] {
  const yearMap = new Map<number, YearCategoryData>();

  for (const row of csvData) {
    const year = row.date.getFullYear();
    if (!yearMap.has(year)) {
      yearMap.set(year, {
        year,
        callsForService: 0, onView: 0, propertyCrimes: 0, violentCrimes: 0,
        otherCrimes: 0, gunsSeized: 0, stolenVehiclesRecovered: 0,
        totalArrests: 0, totalDrugSeizures: 0,
      });
    }
    const y = yearMap.get(year)!;
    if (row.category === "CAD" && row.type === "Call For Service") y.callsForService += row.count;
    else if (row.category === "CAD" && row.type === "OnView") y.onView += row.count;
    else if (row.category === "Index crimes" && row.type === "Property") y.propertyCrimes += row.count;
    else if (row.category === "Index crimes" && row.type === "Violent") y.violentCrimes += row.count;
    else if (row.category === "Index crimes" && row.type === "Other") y.otherCrimes += row.count;
    else if (row.category === "Guns") y.gunsSeized += row.count;
    else if (row.category === "Stolen vehicles") y.stolenVehiclesRecovered += row.count;
    else if (row.category === "Arrests") y.totalArrests += row.count;
    else if (row.category === "Drugs") y.totalDrugSeizures += row.count;
  }

  return Array.from(yearMap.values())
    .sort((a, b) => a.year - b.year)
    .map(y => ({
      ...y,
      callsForService: Math.round(y.callsForService),
      onView: Math.round(y.onView),
      propertyCrimes: Math.round(y.propertyCrimes),
      violentCrimes: Math.round(y.violentCrimes),
      otherCrimes: Math.round(y.otherCrimes),
      gunsSeized: Math.round(y.gunsSeized),
      stolenVehiclesRecovered: Math.round(y.stolenVehiclesRecovered),
      totalArrests: Math.round(y.totalArrests),
    }));
}

export function getDrugTrends(startDate?: string, endDate?: string): DrugTrendPoint[] {
  const filtered = filterByDateRange(csvData.filter(r => r.category === "Drugs"), startDate, endDate);
  const monthMap = new Map<string, { date: Date; cocaine: number; fentanyl: number; heroin: number; methamphetamine: number; opium: number; other: number }>();

  for (const row of filtered) {
    const monthKey = getMonthKey(row.date);
    if (!monthMap.has(monthKey)) {
      monthMap.set(monthKey, { date: new Date(row.date.getFullYear(), row.date.getMonth(), 1), cocaine: 0, fentanyl: 0, heroin: 0, methamphetamine: 0, opium: 0, other: 0 });
    }
    const m = monthMap.get(monthKey)!;
    const drugType = row.type.toLowerCase();
    if (drugType === "cocaine") m.cocaine += row.count;
    else if (drugType === "fentanyl") m.fentanyl += row.count;
    else if (drugType === "heroin") m.heroin += row.count;
    else if (drugType === "methamphetamine") m.methamphetamine += row.count;
    else if (drugType === "opium") m.opium += row.count;
    else m.other += row.count;
  }

  return Array.from(monthMap.entries())
    .sort((a, b) => a[1].date.getTime() - b[1].date.getTime())
    .map(([month, d]) => ({
      month,
      cocaine: Math.round(d.cocaine * 100) / 100,
      fentanyl: Math.round(d.fentanyl * 100) / 100,
      heroin: Math.round(d.heroin * 100) / 100,
      methamphetamine: Math.round(d.methamphetamine * 100) / 100,
      opium: Math.round(d.opium * 100) / 100,
      other: Math.round(d.other * 100) / 100,
    }));
}

export function getArrestTrends(startDate?: string, endDate?: string): ArrestTrendPoint[] {
  const filtered = filterByDateRange(csvData.filter(r => r.category === "Arrests"), startDate, endDate);
  const monthMap = new Map<string, { date: Date; arresteeCount: number; jailBookings: number; misdemeanorCitations: number }>();

  for (const row of filtered) {
    const monthKey = getMonthKey(row.date);
    if (!monthMap.has(monthKey)) {
      monthMap.set(monthKey, { date: new Date(row.date.getFullYear(), row.date.getMonth(), 1), arresteeCount: 0, jailBookings: 0, misdemeanorCitations: 0 });
    }
    const m = monthMap.get(monthKey)!;
    if (row.type === "Arrestee count") m.arresteeCount += row.count;
    else if (row.type === "Jail bookings") m.jailBookings += row.count;
    else if (row.type === "Misdemeanor citations") m.misdemeanorCitations += row.count;
  }

  return Array.from(monthMap.entries())
    .sort((a, b) => a[1].date.getTime() - b[1].date.getTime())
    .map(([month, d]) => ({
      month,
      arresteeCount: Math.round(d.arresteeCount),
      jailBookings: Math.round(d.jailBookings),
      misdemeanorCitations: Math.round(d.misdemeanorCitations),
    }));
}

export function getSummaryStats(startDate?: string, endDate?: string): SummaryStats {
  const filtered = filterByDateRange(csvData, startDate, endDate);

  const cfs = sumCounts(getByCategory(filtered, "CAD", "Call For Service"));
  const onView = sumCounts(getByCategory(filtered, "CAD", "OnView"));
  const prop = sumCounts(getByCategory(filtered, "Index crimes", "Property"));
  const viol = sumCounts(getByCategory(filtered, "Index crimes", "Violent"));
  const other = sumCounts(getByCategory(filtered, "Index crimes", "Other"));
  const guns = sumCounts(getByCategory(filtered, "Guns", "Guns seized"));
  const stolen = sumCounts(getByCategory(filtered, "Stolen vehicles", "Recovered stolen vehicle"));
  const arrests = sumCounts(filtered.filter(r => r.category === "Arrests" && r.type === "Arrestee count"));
  const jail = sumCounts(filtered.filter(r => r.category === "Arrests" && r.type === "Jail bookings"));
  const misd = sumCounts(filtered.filter(r => r.category === "Arrests" && r.type === "Misdemeanor citations"));
  const drugs = filtered.filter(r => r.category === "Drugs").reduce((sum, r) => sum + r.count, 0);

  const dates = filtered.map(r => r.date).sort((a, b) => a.getTime() - b.getTime());
  const formatDate = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;

  return {
    callsForService: Math.round(cfs),
    onView: Math.round(onView),
    propertyCrimes: Math.round(prop),
    violentCrimes: Math.round(viol),
    otherCrimes: Math.round(other),
    gunsSeized: Math.round(guns),
    stolenVehiclesRecovered: Math.round(stolen),
    totalArrests: Math.round(arrests),
    jailBookings: Math.round(jail),
    misdemeanorCitations: Math.round(misd),
    drugSeizureCount: drugs,
    dateRange: {
      start: dates.length > 0 ? formatDate(dates[0]) : "",
      end: dates.length > 0 ? formatDate(dates[dates.length - 1]) : "",
    },
  };
}

export function getCampingData(startDate?: string, endDate?: string): CampingData {
  const filtered = filterCampingByDateRange(campingCsvData, startDate, endDate);

  const yearMap = new Map<number, { camping: number; panhandling: number }>();
  const monthMap = new Map<string, { camping: number; panhandling: number }>();
  const areaMap = new Map<string, { camping: number; panhandling: number }>();
  const severityMap = new Map<string, number>();

  let totalCamping = 0;
  let totalPanhandling = 0;

  for (const row of filtered) {
    const year = row.offenseDate.getFullYear();
    if (!yearMap.has(year)) yearMap.set(year, { camping: 0, panhandling: 0 });
    const yEntry = yearMap.get(year)!;

    const monthKey = `${row.offenseDate.toLocaleString("en-US", { month: "short" })} ${row.offenseDate.getFullYear()}`;
    if (!monthMap.has(monthKey)) monthMap.set(monthKey, { camping: 0, panhandling: 0 });
    const mEntry = monthMap.get(monthKey)!;

    const areaLabel = row.area === "NULL" || row.area === "" ? "Other/Unspecified" : row.area;
    if (!areaMap.has(areaLabel)) areaMap.set(areaLabel, { camping: 0, panhandling: 0 });
    const aEntry = areaMap.get(areaLabel)!;

    const sevLabel = row.severity === "NULL" || row.severity === "" ? "Unknown" : row.severity;
    severityMap.set(sevLabel, (severityMap.get(sevLabel) || 0) + 1);

    if (row.chargeType === "Camping") {
      yEntry.camping++;
      mEntry.camping++;
      aEntry.camping++;
      totalCamping++;
    } else {
      yEntry.panhandling++;
      mEntry.panhandling++;
      aEntry.panhandling++;
      totalPanhandling++;
    }
  }

  const years = Array.from(yearMap.keys()).sort((a, b) => a - b);
  const ytdByYear = years.map(y => ({ year: y, ...yearMap.get(y)! }));

  const allMonthDates = filtered.map(r => new Date(r.offenseDate.getFullYear(), r.offenseDate.getMonth(), 1)).sort((a, b) => a.getTime() - b.getTime());
  const uniqueMonthKeys: string[] = [];
  const seen = new Set<string>();
  for (const d of allMonthDates) {
    const key = `${d.toLocaleString("en-US", { month: "short" })} ${d.getFullYear()}`;
    if (!seen.has(key)) { seen.add(key); uniqueMonthKeys.push(key); }
  }
  const monthOverMonth = uniqueMonthKeys.map(m => ({ month: m, ...monthMap.get(m)! }));

  const byLocation = Array.from(areaMap.entries())
    .map(([area, counts]) => ({ area, ...counts }))
    .sort((a, b) => (b.camping + b.panhandling) - (a.camping + a.panhandling));

  const bySeverity = Array.from(severityMap.entries())
    .map(([severity, count]) => ({ severity, count }))
    .sort((a, b) => b.count - a.count);

  return { ytdByYear, monthOverMonth, byLocation, bySeverity, totalCamping, totalPanhandling };
}

export function getAllDataAsContext(startDate?: string, endDate?: string): string {
  const summary = getSummaryStats(startDate, endDate);
  const trends = getWeeklyTrends(startDate, endDate);
  const yearComparison = getYearOverYearComparison();
  const drugTrends = getDrugTrends(startDate, endDate);
  const arrestTrends = getArrestTrends(startDate, endDate);
  const camping = getCampingData(startDate, endDate);

  const isFiltered = !!(startDate || endDate);
  const dateLabel = isFiltered
    ? `Filtered Data: ${summary.dateRange.start} to ${summary.dateRange.end}`
    : `All Available Data: ${summary.dateRange.start} to ${summary.dateRange.end}`;

  let context = `=== SLCPD DATA ANALYSIS — ${dateLabel} ===\n`;
  context += `NOTE: This analysis is based on ${isFiltered ? "a filtered subset of" : "ALL"} SLCPD data covering ${summary.dateRange.start} through ${summary.dateRange.end}. All numbers, trends, and recommendations below reflect ONLY this date range.\n\n`;

  context += `--- Totals for Period (${summary.dateRange.start} to ${summary.dateRange.end}) ---\n`;
  context += `Calls for Service: ${summary.callsForService.toLocaleString()}\n`;
  context += `On View: ${summary.onView.toLocaleString()}\n`;
  context += `Property Crimes: ${summary.propertyCrimes.toLocaleString()}\n`;
  context += `Violent Crimes: ${summary.violentCrimes.toLocaleString()}\n`;
  context += `Other Crimes: ${summary.otherCrimes.toLocaleString()}\n`;
  context += `Guns Seized: ${summary.gunsSeized.toLocaleString()}\n`;
  context += `Stolen Vehicles Recovered: ${summary.stolenVehiclesRecovered.toLocaleString()}\n`;
  context += `Total Arrests: ${summary.totalArrests.toLocaleString()}\n`;
  context += `Jail Bookings: ${summary.jailBookings.toLocaleString()}\n`;
  context += `Misdemeanor Citations: ${summary.misdemeanorCitations.toLocaleString()}\n`;
  context += `Drug Seizure Incidents: ${summary.drugSeizureCount.toLocaleString()}\n\n`;

  context += `\n=== YEAR-OVER-YEAR COMPARISON ===\n\n`;
  for (const y of yearComparison) {
    context += `${y.year}: CFS=${y.callsForService.toLocaleString()}, OnView=${y.onView.toLocaleString()}, ` +
      `Property=${y.propertyCrimes.toLocaleString()}, Violent=${y.violentCrimes.toLocaleString()}, ` +
      `Guns=${y.gunsSeized}, StolenVeh=${y.stolenVehiclesRecovered}, ` +
      `Arrests=${y.totalArrests.toLocaleString()}, DrugSeizures=${y.totalDrugSeizures}\n`;
  }

  context += `\n=== WEEKLY TRENDS (${isFiltered ? "Filtered Period" : "Last 90 Days"}) ===\n\n`;
  const recentWeeks = trends.slice(-12);
  for (const w of recentWeeks) {
    context += `Week of ${w.weekStart}: CFS=${w.callsForService}, OnView=${w.onView}, ` +
      `Property=${w.propertyCrimes}, Violent=${w.violentCrimes}, Guns=${w.gunsSeized}, StolenVeh=${w.stolenVehiclesRecovered}\n`;
  }

  context += `\n=== DRUG SEIZURE TRENDS (Last 6 Months) ===\n\n`;
  for (const d of drugTrends) {
    context += `${d.month}: Fentanyl=${d.fentanyl}g, Meth=${d.methamphetamine}g, ` +
      `Cocaine=${d.cocaine}g, Heroin=${d.heroin}g, Other=${d.other}g\n`;
  }

  context += `\n=== ARREST TRENDS (Last 6 Months) ===\n\n`;
  for (const a of arrestTrends) {
    context += `${a.month}: Arrestees=${a.arresteeCount}, JailBookings=${a.jailBookings}, MisdCitations=${a.misdemeanorCitations}\n`;
  }

  context += "\n=== CAMPING & PANHANDLING CHARGES ===\n\n";
  context += `Total Camping Charges: ${camping.totalCamping.toLocaleString()}\n`;
  context += `Total Panhandling Charges: ${camping.totalPanhandling.toLocaleString()}\n\n`;
  context += "By Year:\n";
  for (const y of camping.ytdByYear) {
    context += `  ${y.year}: Camping=${y.camping}, Panhandling=${y.panhandling}\n`;
  }
  context += "\nMonthly Trends:\n";
  for (const m of camping.monthOverMonth) {
    context += `  ${m.month}: Camping=${m.camping}, Panhandling=${m.panhandling}\n`;
  }
  context += "\nBy Location Area:\n";
  for (const l of camping.byLocation) {
    context += `  ${l.area}: Camping=${l.camping}, Panhandling=${l.panhandling}\n`;
  }

  return context;
}
