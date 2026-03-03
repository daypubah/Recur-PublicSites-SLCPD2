export interface WeeklyAreaData {
  area: string;
  weeks: string[];
  callsForService: number[];
  onView: number[];
  propertyOffenses: number[];
  violentOffenses: number[];
  gunsSeized: number[];
  stolenVehiclesRecovered: number[];
}

export interface CallsForServiceComparison {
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

export interface CampingData {
  ytdByYear: { year: number; camping: number; panhandling: number }[];
  monthOverMonth: { month: string; camping: number; panhandling: number }[];
}

export function getWeeklyAreaStats(): WeeklyAreaData[] {
  const weeks = ["12/28/25", "1/4/26", "1/11/26", "1/18/26", "1/25/26", "2/1/26", "2/8/26", "2/15/26", "2/22/26", "3/1/26"];

  return [
    {
      area: "Citywide",
      weeks,
      callsForService: [868, 2248, 2147, 2121, 2248, 2365, 2207, 2198, 2293, 60],
      onView: [995, 2289, 2369, 2595, 2272, 2208, 2103, 2071, 2195, 38],
      propertyOffenses: [67, 207, 172, 166, 143, 136, 165, 130, 124, 0],
      violentOffenses: [17, 21, 28, 23, 26, 19, 22, 31, 28, 0],
      gunsSeized: [0, 17, 3, 17, 7, 4, 5, 4, 10, 0],
      stolenVehiclesRecovered: [1, 8, 8, 1, 7, 4, 6, 4, 1, 0],
    },
    {
      area: "Central",
      weeks,
      callsForService: [376, 797, 788, 783, 855, 962, 851, 794, 869, 29],
      onView: [391, 1106, 1134, 1176, 1074, 1095, 1109, 1013, 1043, 12],
      propertyOffenses: [28, 79, 55, 57, 56, 43, 49, 49, 44, 0],
      violentOffenses: [5, 6, 11, 9, 9, 11, 10, 10, 12, 0],
      gunsSeized: [0, 1, 3, 1, 3, 0, 2, 1, 1, 0],
      stolenVehiclesRecovered: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      area: "Liberty",
      weeks,
      callsForService: [223, 627, 581, 587, 632, 636, 568, 625, 625, 9],
      onView: [288, 625, 640, 722, 598, 578, 510, 545, 512, 14],
      propertyOffenses: [23, 61, 63, 57, 51, 56, 65, 34, 44, 0],
      violentOffenses: [8, 5, 4, 5, 6, 6, 4, 10, 8, 0],
      gunsSeized: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      stolenVehiclesRecovered: [1, 2, 4, 1, 1, 1, 5, 0, 0, 0],
    },
    {
      area: "Pioneer",
      weeks,
      callsForService: [229, 708, 671, 632, 653, 664, 655, 653, 655, 22],
      onView: [312, 533, 573, 665, 569, 509, 461, 484, 586, 12],
      propertyOffenses: [15, 59, 50, 46, 34, 34, 43, 45, 31, 0],
      violentOffenses: [4, 10, 13, 9, 11, 2, 8, 11, 8, 0],
      gunsSeized: [0, 15, 0, 13, 1, 2, 2, 1, 6, 0],
      stolenVehiclesRecovered: [0, 3, 2, 0, 1, 1, 1, 2, 1, 0],
    },
    {
      area: "Airport",
      weeks: weeks.slice(0, 9),
      callsForService: [40, 116, 107, 119, 108, 103, 133, 126, 144],
      onView: [4, 25, 22, 32, 31, 26, 23, 29, 54],
      propertyOffenses: [1, 8, 4, 6, 2, 3, 8, 2, 5],
      violentOffenses: [0, 0, 0, 0, 0, 0, 0, 0, 0],
      gunsSeized: [0, 1, 0, 0, 1, 1, 0, 2, 2],
      stolenVehiclesRecovered: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      area: "Downtown Safety Initiative",
      weeks,
      callsForService: [203, 381, 393, 377, 418, 475, 404, 349, 434, 16],
      onView: [301, 750, 775, 778, 719, 756, 723, 684, 698, 4],
      propertyOffenses: [13, 44, 24, 23, 29, 9, 20, 16, 18, 0],
      violentOffenses: [3, 4, 3, 5, 5, 6, 5, 5, 8, 0],
      gunsSeized: [0, 0, 0, 1, 1, 0, 0, 0, 1, 0],
      stolenVehiclesRecovered: [0, 2, 0, 0, 0, 0, 0, 1, 0, 0],
    },
    {
      area: "Jordan River Trail",
      weeks,
      callsForService: [91, 271, 226, 219, 226, 224, 211, 228, 246, 8],
      onView: [176, 328, 317, 361, 341, 309, 257, 284, 333, 3],
      propertyOffenses: [3, 11, 11, 11, 8, 12, 14, 7, 10, 0],
      violentOffenses: [3, 2, 7, 4, 5, 1, 2, 5, 4, 0],
      gunsSeized: [0, 3, 0, 0, 1, 0, 2, 0, 0, 0],
      stolenVehiclesRecovered: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    },
    {
      area: "North Temple",
      weeks,
      callsForService: [16, 62, 37, 46, 50, 39, 46, 35, 49, 0],
      onView: [52, 115, 91, 105, 109, 96, 96, 93, 118, 1],
      propertyOffenses: [0, 4, 4, 4, 0, 2, 3, 1, 0, 0],
      violentOffenses: [1, 1, 2, 1, 2, 0, 2, 2, 0, 0],
      gunsSeized: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      stolenVehiclesRecovered: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      area: "Ballpark",
      weeks,
      callsForService: [9, 31, 24, 23, 30, 26, 28, 29, 28, 0],
      onView: [51, 78, 77, 88, 78, 78, 73, 70, 71, 2],
      propertyOffenses: [0, 1, 1, 2, 2, 3, 0, 1, 0, 0],
      violentOffenses: [0, 0, 0, 0, 0, 2, 0, 0, 1, 0],
      gunsSeized: [0, 0, 0, 3, 0, 1, 1, 0, 0, 0],
      stolenVehiclesRecovered: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      area: "Main Street",
      weeks,
      callsForService: [34, 33, 36, 23, 50, 56, 34, 46, 50, 4],
      onView: [54, 95, 115, 111, 111, 104, 119, 120, 99, 0],
      propertyOffenses: [5, 2, 2, 4, 5, 2, 1, 1, 1, 0],
      violentOffenses: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      gunsSeized: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      stolenVehiclesRecovered: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    },
  ];
}

export function getCallsForServiceComparisons(): CallsForServiceComparison[] {
  return [
    {
      area: "Citywide",
      dateRange: "2/23/2026-3/1/2026",
      yearlyData: [
        { year: 2018, calls: 1624 }, { year: 2019, calls: 1832 }, { year: 2020, calls: 2120 },
        { year: 2021, calls: 2105 }, { year: 2022, calls: 2291 }, { year: 2023, calls: 2201 },
        { year: 2024, calls: 2243 }, { year: 2025, calls: 2432 }, { year: 2026, calls: 2164 },
      ],
      currentYear: 2164,
      diffFromLastYear: -268,
      pctChangeFromLastYear: -11.0,
      diffFrom3YRAvg: -128,
      pctChangeFrom3YRAvg: -5.6,
      topCallTypes: [
        { type: "Suspicious Person", thisYear: 133, lastYear: 178, diff: -45, pctChange: -25.3 },
        { type: "Citizen/Motorist Assist", thisYear: 132, lastYear: 104, diff: 28, pctChange: 26.9 },
        { type: "Cell 911 Hangup", thisYear: 121, lastYear: 127, diff: -6, pctChange: -4.7 },
        { type: "Unwanted Person", thisYear: 120, lastYear: 128, diff: -8, pctChange: -6.3 },
        { type: "Assist Other Agency", thisYear: 116, lastYear: 166, diff: -50, pctChange: -30.1 },
      ],
      topAddresses: [
        { address: "242 W Paramount Ave", thisYear: 26, lastYear: 20, diff: 6, pctChange: 30.0 },
        { address: "1925 W North Temple St", thisYear: 22, lastYear: 19, diff: 3, pctChange: 15.8 },
        { address: "820 W 200 S", thisYear: 19, lastYear: 0, diff: 19, pctChange: 0 },
        { address: "1966 S 200 E", thisYear: 14, lastYear: 2, diff: 12, pctChange: 600.0 },
        { address: "888 S 400 W", thisYear: 13, lastYear: 5, diff: 8, pctChange: 160.0 },
      ],
    },
    {
      area: "Central",
      dateRange: "2/23/2026-3/1/2026",
      yearlyData: [
        { year: 2018, calls: 664 }, { year: 2019, calls: 697 }, { year: 2020, calls: 738 },
        { year: 2021, calls: 667 }, { year: 2022, calls: 820 }, { year: 2023, calls: 798 },
        { year: 2024, calls: 778 }, { year: 2025, calls: 830 }, { year: 2026, calls: 766 },
      ],
      currentYear: 766,
      diffFromLastYear: -64,
      pctChangeFromLastYear: -7.7,
      diffFrom3YRAvg: -36,
      pctChangeFrom3YRAvg: -4.5,
      topCallTypes: [
        { type: "Unwanted Person", thisYear: 62, lastYear: 59, diff: 3, pctChange: 5.1 },
        { type: "Suspicious Person", thisYear: 48, lastYear: 50, diff: -2, pctChange: -4.0 },
        { type: "Citizen/Motorist Assist", thisYear: 43, lastYear: 42, diff: 1, pctChange: 2.4 },
        { type: "Transient Problem", thisYear: 43, lastYear: 52, diff: -9, pctChange: -17.3 },
        { type: "Cell 911 Hangup", thisYear: 41, lastYear: 42, diff: -1, pctChange: -2.4 },
      ],
      topAddresses: [
        { address: "131 E 700 S", thisYear: 12, lastYear: 26, diff: -14, pctChange: -53.8 },
        { address: "210 E 400 S", thisYear: 11, lastYear: 18, diff: -7, pctChange: -38.9 },
        { address: "463 S 400 W", thisYear: 10, lastYear: 7, diff: 3, pctChange: 42.9 },
        { address: "455 S 500 E", thisYear: 9, lastYear: 5, diff: 4, pctChange: 80.0 },
        { address: "115 S 300 E", thisYear: 7, lastYear: 6, diff: 1, pctChange: 16.7 },
      ],
    },
    {
      area: "Liberty",
      dateRange: "2/23/2026-3/1/2026",
      yearlyData: [
        { year: 2018, calls: 504 }, { year: 2019, calls: 593 }, { year: 2020, calls: 645 },
        { year: 2021, calls: 652 }, { year: 2022, calls: 708 }, { year: 2023, calls: 649 },
        { year: 2024, calls: 650 }, { year: 2025, calls: 638 }, { year: 2026, calls: 602 },
      ],
      currentYear: 602,
      diffFromLastYear: -36,
      pctChangeFromLastYear: -5.6,
      diffFrom3YRAvg: -44,
      pctChangeFrom3YRAvg: -6.8,
      topCallTypes: [
        { type: "Citizen/Motorist Assist", thisYear: 49, lastYear: 28, diff: 21, pctChange: 75.0 },
        { type: "Suspicious Person", thisYear: 33, lastYear: 57, diff: -24, pctChange: -42.1 },
        { type: "Assist Other Agency", thisYear: 25, lastYear: 46, diff: -21, pctChange: -45.7 },
        { type: "Cell 911 Hangup", thisYear: 25, lastYear: 40, diff: -15, pctChange: -37.5 },
        { type: "Traffic Accident", thisYear: 24, lastYear: 16, diff: 8, pctChange: 50.0 },
      ],
      topAddresses: [
        { address: "242 W Paramount Ave", thisYear: 26, lastYear: 20, diff: 6, pctChange: 30.0 },
        { address: "1966 S 200 E", thisYear: 14, lastYear: 2, diff: 12, pctChange: 600.0 },
        { address: "888 S 400 W", thisYear: 13, lastYear: 5, diff: 8, pctChange: 160.0 },
        { address: "1110 S 300 W", thisYear: 11, lastYear: 6, diff: 5, pctChange: 83.3 },
        { address: "999 S Main St", thisYear: 11, lastYear: 8, diff: 3, pctChange: 37.5 },
      ],
    },
    {
      area: "Pioneer",
      dateRange: "2/23/2026-3/1/2026",
      yearlyData: [
        { year: 2018, calls: 456 }, { year: 2019, calls: 540 }, { year: 2020, calls: 575 },
        { year: 2021, calls: 696 }, { year: 2022, calls: 578 }, { year: 2023, calls: 595 },
        { year: 2024, calls: 714 }, { year: 2025, calls: 841 }, { year: 2026, calls: 662 },
      ],
      currentYear: 662,
      diffFromLastYear: -179,
      pctChangeFromLastYear: -21.3,
      diffFrom3YRAvg: -55,
      pctChangeFrom3YRAvg: -7.6,
      topCallTypes: [
        { type: "Cell 911 Hangup", thisYear: 55, lastYear: 43, diff: 12, pctChange: 27.9 },
        { type: "Suspicious Person", thisYear: 44, lastYear: 63, diff: -19, pctChange: -30.2 },
        { type: "Assist Other Agency", thisYear: 33, lastYear: 41, diff: -8, pctChange: -19.5 },
        { type: "Transient Problem", thisYear: 29, lastYear: 87, diff: -58, pctChange: -66.7 },
        { type: "Unwanted Person", thisYear: 29, lastYear: 41, diff: -12, pctChange: -29.3 },
      ],
      topAddresses: [
        { address: "1925 W North Temple St", thisYear: 22, lastYear: 19, diff: 3, pctChange: 15.8 },
        { address: "820 W 200 S", thisYear: 19, lastYear: 0, diff: 19, pctChange: 0 },
        { address: "2025 S 900 W", thisYear: 10, lastYear: 9, diff: 1, pctChange: 11.1 },
        { address: "182 N 900 W", thisYear: 9, lastYear: 2, diff: 7, pctChange: 350.0 },
        { address: "1226 W Indiana Ave", thisYear: 7, lastYear: 0, diff: 7, pctChange: 0 },
      ],
    },
  ];
}

export function getCampingData(): CampingData {
  return {
    ytdByYear: [
      { year: 2018, camping: 11, panhandling: 11 },
      { year: 2019, camping: 8, panhandling: 3 },
      { year: 2020, camping: 11, panhandling: 8 },
      { year: 2021, camping: 3, panhandling: 1 },
      { year: 2022, camping: 4, panhandling: 1 },
      { year: 2023, camping: 4, panhandling: 2 },
      { year: 2024, camping: 168, panhandling: 4 },
      { year: 2025, camping: 44, panhandling: 6 },
      { year: 2026, camping: 410, panhandling: 21 },
    ],
    monthOverMonth: [
      { month: "Apr 2025", camping: 38, panhandling: 1 },
      { month: "May 2025", camping: 23, panhandling: 1 },
      { month: "Jun 2025", camping: 16, panhandling: 1 },
      { month: "Jul 2025", camping: 23, panhandling: 2 },
      { month: "Aug 2025", camping: 45, panhandling: 0 },
      { month: "Sep 2025", camping: 52, panhandling: 1 },
      { month: "Oct 2025", camping: 65, panhandling: 1 },
      { month: "Nov 2025", camping: 99, panhandling: 0 },
      { month: "Dec 2025", camping: 84, panhandling: 0 },
      { month: "Jan 2026", camping: 81, panhandling: 0 },
      { month: "Feb 2026", camping: 102, panhandling: 6 },
      { month: "Mar 2026", camping: 0, panhandling: 0 },
    ],
  };
}

export function getAllDataAsContext(): string {
  const areaStats = getWeeklyAreaStats();
  const cfs = getCallsForServiceComparisons();
  const camping = getCampingData();

  let context = "=== WEEKLY AREA STATISTICS (Data through 3/1/2026) ===\n\n";

  for (const area of areaStats) {
    const validWeeks = area.weeks.length >= 9 ? area.weeks.slice(1, 9) : area.weeks;
    const validCFS = area.callsForService.slice(1, 9);
    const validProp = area.propertyOffenses.slice(1, 9);
    const validViol = area.violentOffenses.slice(1, 9);

    context += `--- ${area.area} ---\n`;
    context += `Weeks: ${validWeeks.join(", ")}\n`;
    context += `Calls for Service: ${validCFS.join(", ")} (Total: ${validCFS.reduce((a, b) => a + b, 0)})\n`;
    context += `Property Offenses: ${validProp.join(", ")} (Total: ${validProp.reduce((a, b) => a + b, 0)})\n`;
    context += `Violent Offenses: ${validViol.join(", ")} (Total: ${validViol.reduce((a, b) => a + b, 0)})\n`;
    context += `Guns Seized: ${area.gunsSeized.slice(0, 9).join(", ")} (Total: ${area.gunsSeized.reduce((a, b) => a + b, 0)})\n\n`;
  }

  context += "\n=== LAST 7 DAYS CALLS FOR SERVICE COMPARISON (Week of 2/23-3/1/2026) ===\n\n";

  for (const comp of cfs) {
    context += `--- ${comp.area} ---\n`;
    context += `Current (2026): ${comp.currentYear} calls\n`;
    context += `vs Last Year: ${comp.diffFromLastYear} (${comp.pctChangeFromLastYear}%)\n`;
    context += `vs 3-Year Avg: ${comp.diffFrom3YRAvg} (${comp.pctChangeFrom3YRAvg}%)\n`;
    context += `Year-by-year: ${comp.yearlyData.map(y => `${y.year}: ${y.calls}`).join(", ")}\n`;
    context += `Top call types: ${comp.topCallTypes.map(t => `${t.type}: ${t.thisYear} (${t.diff >= 0 ? "+" : ""}${t.diff})`).join(", ")}\n`;
    context += `Top addresses: ${comp.topAddresses.map(a => `${a.address}: ${a.thisYear} calls`).join(", ")}\n\n`;
  }

  context += "\n=== CAMPING & PANHANDLING CHARGES ===\n\n";
  context += "YTD Comparisons (through March 1):\n";
  for (const y of camping.ytdByYear) {
    context += `  ${y.year}: Camping=${y.camping}, Panhandling=${y.panhandling}\n`;
  }
  context += "\nDSI Month-over-Month:\n";
  for (const m of camping.monthOverMonth) {
    context += `  ${m.month}: Camping=${m.camping}, Panhandling=${m.panhandling}\n`;
  }

  return context;
}
