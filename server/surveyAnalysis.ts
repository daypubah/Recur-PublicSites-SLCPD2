import XLSX from "xlsx";
import path from "path";

interface MultiSelectTally {
  label: string;
  count: number;
  percent: number;
}

interface RatingDistribution {
  value: number;
  count: number;
}

interface RatingSummary {
  avg: number;
  n: number;
  scale: string;
  distribution: RatingDistribution[];
}

export interface InternalSurveySummary {
  totalResponses: number;
  roles: Record<string, number>;
  tenure: Record<string, number>;
  ratings: {
    morale: RatingSummary;
    leadershipEffectiveness: RatingSummary;
    policySupport: RatingSummary;
    toolsAdequacy: RatingSummary;
    systemCoordination: RatingSummary;
    reverseCoordination: RatingSummary;
    diversifiedResponse: Record<string, number>;
  };
  priorities: MultiSelectTally[];
  investments: MultiSelectTally[];
  trainingNeeds: MultiSelectTally[];
  openEndedCounts: { question: string; responseCount: number }[];
}

interface CommunityBreakdown {
  totalResponses: number;
  safetyRating: RatingSummary;
  safetyImproved: Record<string, number>;
  responsiveness: RatingSummary;
  staffingAdequacy: Record<string, number>;
  effectivenessAreas: MultiSelectTally[];
  crimeProblems: MultiSelectTally[];
  priorities: MultiSelectTally[];
}

interface BusinessBreakdown {
  totalResponses: number;
  safetyRating: RatingSummary;
  visibilityRating: RatingSummary;
  crimeTypes: MultiSelectTally[];
  priorities: MultiSelectTally[];
}

interface CriminalJusticeBreakdown {
  totalResponses: number;
  partnershipEffectiveness: RatingSummary;
  communicationEffectiveness: RatingSummary;
  reportQuality: RatingSummary;
  multiAgencyCoordination: RatingSummary;
  communicationGaps: MultiSelectTally[];
}

interface GovernmentBreakdown {
  totalResponses: number;
  coordinationEffectiveness: RatingSummary;
  communication: RatingSummary;
  dataSharingQuality: RatingSummary;
  multiDeptCoordination: RatingSummary;
  coordinationGaps: MultiSelectTally[];
  strategicPriorities: MultiSelectTally[];
}

interface NonprofitBreakdown {
  totalResponses: number;
  collaborativeEfforts: RatingSummary;
  communication: RatingSummary;
  responsiveness: RatingSummary;
  coordination: RatingSummary;
  empathyRespect: RatingSummary;
  supportAreas: MultiSelectTally[];
  priorities: MultiSelectTally[];
}

export interface ExternalSurveySummary {
  totalResponses: number;
  respondentTypes: Record<string, number>;
  community: CommunityBreakdown;
  business: BusinessBreakdown;
  criminalJustice: CriminalJusticeBreakdown;
  government: GovernmentBreakdown;
  nonprofit: NonprofitBreakdown;
}

export interface SurveyResultsSummary {
  internal: InternalSurveySummary;
  external: ExternalSurveySummary;
  included: string[];
  excluded: string[];
}

export interface CommentGroup {
  question: string;
  shortLabel: string;
  source: "internal" | "external";
  respondentType?: string;
  responses: string[];
}

export interface ThemeSummary {
  question: string;
  shortLabel: string;
  source: "internal" | "external";
  themes: { theme: string; count: number; examples: string[] }[];
  totalResponses: number;
}

let cachedSummary: SurveyResultsSummary | null = null;
let cachedComments: CommentGroup[] | null = null;

function countMultiSelect(data: any[], field: string, total: number): MultiSelectTally[] {
  const counts: Record<string, number> = {};
  data.forEach((r) => {
    const val = r[field];
    if (val && typeof val === "string") {
      val.split(";").forEach((item: string) => {
        const trimmed = item.trim();
        if (trimmed) counts[trimmed] = (counts[trimmed] || 0) + 1;
      });
    }
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({
      label,
      count,
      percent: Math.round((count / total) * 100),
    }));
}

function getRatingSummary(data: any[], field: string, scale: string = "1-10"): RatingSummary {
  const vals = data.map((r) => r[field]).filter((v) => v != null && typeof v === "number");
  const dist: Record<number, number> = {};
  vals.forEach((v) => {
    dist[v] = (dist[v] || 0) + 1;
  });
  return {
    avg: vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : 0,
    n: vals.length,
    scale,
    distribution: Object.entries(dist)
      .map(([value, count]) => ({ value: Number(value), count }))
      .sort((a, b) => a.value - b.value),
  };
}

function countCategorical(data: any[], field: string): Record<string, number> {
  const counts: Record<string, number> = {};
  data.forEach((r) => {
    const v = r[field];
    if (v && typeof v === "string" && v.trim()) {
      counts[v.trim()] = (counts[v.trim()] || 0) + 1;
    }
  });
  return counts;
}

export function loadSurveyData(): SurveyResultsSummary {
  if (cachedSummary) return cachedSummary;

  const internalPath = path.join(process.cwd(), "attached_assets", "Internal_2026-04-01_1775579044875.xlsx");
  const externalPath = path.join(process.cwd(), "attached_assets", "External_2026-04-01_1775579044876.xlsx");

  const internalWb = XLSX.readFile(internalPath);
  const internalData = XLSX.utils.sheet_to_json(internalWb.Sheets[internalWb.SheetNames[0]]);
  console.log(`Loaded ${internalData.length} internal survey responses`);

  const externalWb = XLSX.readFile(externalPath);
  const externalData = XLSX.utils.sheet_to_json(externalWb.Sheets[externalWb.SheetNames[0]]);
  console.log(`Loaded ${externalData.length} external survey responses`);

  const roleField = "Select the role that best describes you so we can ask the most relevant questions.";
  const community = externalData.filter((r) => (r[roleField] || "").includes("Community"));
  const business = externalData.filter((r) => (r[roleField] || "").includes("Business"));
  const crimJustice = externalData.filter((r) => (r[roleField] || "").includes("Criminal Justice"));
  const government = externalData.filter((r) => (r[roleField] || "").includes("Government"));
  const nonprofit = externalData.filter((r) => (r[roleField] || "").includes("Nonprofit"));

  const internalOpenFields = [
    "How has your decision-making changed over the last five years? Are there decisions you feel more confident about, and are there areas where you feel more hesitation?",
    "What would make you want to stay with SLCPD longer?",
    "Is there anything else about morale or culture you'd like to share? ",
    "If you'd like to elaborate on your ratings above, use the text box below:",
    "If you could fix one operational challenge that the department currently works around, what would it be and why?",
    "If you could rewrite one department policy or procedure, which would it be and why?",
    "What is the one thing you'd most like to see improved in the department?",
    "Any other thoughts on operations, policies, or tools?",
    "How can the department better manage personnel allocations?",
    "Outside of your current unit, what additional resources or functions would help you do your job better?",
    "Are there tasks currently being performed that could be handled by different personnel (sworn or professional staff)? If so, what are they?",
    "Any other thoughts on staffing or resources?",
    "What solutions or innovations have you seen — inside or outside policing — that could help SLCPD address the challenges it faces today or in the next five years?",
    "What capabilities does this department need more of in five years than it does today? What capabilities matter less?",
    "If resources stayed flat, where should the department reallocate time, attention, or effort to have the biggest impact?",
    "What expectations placed on officers today are no longer realistic for the future of policing?",
    "What are we doing that looks productive but doesn't meaningfully improve outcomes?",
    "What uncomfortable conversations does this department need to have if it wants to move us closer to our mission?",
    "Anything else you'd like leadership to hear?",
  ];

  const openEndedCounts = internalOpenFields.map((q) => ({
    question: q,
    responseCount: internalData.filter((r) => r[q] && String(r[q]).trim().length > 5).length,
  }));

  const internal: InternalSurveySummary = {
    totalResponses: internalData.length,
    roles: countCategorical(internalData, "Are you sworn or professional staff?"),
    tenure: countCategorical(internalData, "How long have you been with the department?"),
    ratings: {
      morale: getRatingSummary(internalData, "How would you rate your current morale within the department?"),
      leadershipEffectiveness: getRatingSummary(internalData, "How effective is leadership at addressing the operational issues you face?"),
      policySupport: getRatingSummary(internalData, "How well do current policies and procedures support your ability to do your job?"),
      toolsAdequacy: getRatingSummary(internalData, "How adequate are the tools and technology available to you?"),
      systemCoordination: getRatingSummary(internalData, "How well does SLCPD coordinate with other parts of the system (courts, jail, re-entry services, outreach teams)?"),
      reverseCoordination: getRatingSummary(internalData, "How well do other parts of the system (courts, jail, re-entry services, outreach teams) coordinate back with SLCPD?"),
      diversifiedResponse: countCategorical(internalData, "How effective are our diversified response teams (social workers, community responders, park rangers) at handling calls that don't require sworn officers?"),
    },
    priorities: countMultiSelect(internalData, "Choose up to 5 priorities that would have the greatest impact on your job satisfaction and make you feel valued by the department.", internalData.length),
    investments: countMultiSelect(internalData, "What are the 3 most important investments the department could make to support our people?", internalData.length),
    trainingNeeds: countMultiSelect(internalData, "What are your top training needs?", internalData.length),
    openEndedCounts,
  };

  const external: ExternalSurveySummary = {
    totalResponses: externalData.length,
    respondentTypes: countCategorical(externalData, roleField),
    community: {
      totalResponses: community.length,
      safetyRating: getRatingSummary(community, "How safe do you feel in your neighborhood?"),
      safetyImproved: countCategorical(community, "Has your feeling of safety improved in the last 6 months?"),
      responsiveness: getRatingSummary(community, "How responsive is SLCPD to crime in your neighborhood?"),
      staffingAdequacy: countCategorical(community, "Do you feel SLCPD staffing is adequate to meet your community's needs?"),
      effectivenessAreas: countMultiSelect(community, "Where do you feel SLCPD is most effective?", community.length),
      crimeProblems: countMultiSelect(community, "What are the top crime problems in your community?", community.length),
      priorities: countMultiSelect(community, "What should be SLCPD's top priorities going forward?", community.length),
    },
    business: {
      totalResponses: business.length,
      safetyRating: getRatingSummary(business, "How safe do you feel at and around your business?"),
      visibilityRating: getRatingSummary(business, "How visible is SLCPD's presence near your business?"),
      crimeTypes: countMultiSelect(business, "What types of crime have affected your business?", business.length),
      priorities: countMultiSelect(business, "What should be SLCPD's top priorities for businesses?", business.length),
    },
    criminalJustice: {
      totalResponses: crimJustice.length,
      partnershipEffectiveness: getRatingSummary(crimJustice, "Overall partnership effectiveness"),
      communicationEffectiveness: getRatingSummary(crimJustice, "Communication effectiveness"),
      reportQuality: getRatingSummary(crimJustice, "Report/investigation quality"),
      multiAgencyCoordination: getRatingSummary(crimJustice, "Multi-agency coordination"),
      communicationGaps: countMultiSelect(crimJustice, "Where do communication gaps most commonly occur? ", crimJustice.length),
    },
    government: {
      totalResponses: government.length,
      coordinationEffectiveness: getRatingSummary(government, "Overall interagency coordination effectiveness "),
      communication: getRatingSummary(government, "Communication between agencies"),
      dataSharingQuality: getRatingSummary(government, "Data sharing and reporting quality"),
      multiDeptCoordination: getRatingSummary(government, " Multi-department coordination on public safety"),
      coordinationGaps: countMultiSelect(government, "Where do coordination gaps most commonly occur?", government.length),
      strategicPriorities: countMultiSelect(government, "What should be the strategic priorities for the next 3–5 years? ", government.length),
    },
    nonprofit: {
      totalResponses: nonprofit.length,
      collaborativeEfforts: getRatingSummary(nonprofit, "Overall collaborative efforts"),
      communication: getRatingSummary(nonprofit, " Communication with your organization"),
      responsiveness: getRatingSummary(nonprofit, "Responsiveness to meet community needs"),
      coordination: getRatingSummary(nonprofit, "Coordination for the clients/populations your agency serves"),
      empathyRespect: getRatingSummary(nonprofit, "How well does the police department show empathy and respect while serving your agency and/or clients?"),
      supportAreas: countMultiSelect(nonprofit, "Where could SLCPD better support communities?", nonprofit.length),
      priorities: countMultiSelect(nonprofit, "What should be the top priorities for police-community relations?", nonprofit.length),
    },
  };

  const included = [
    "Internal Survey: All 7 numeric rating questions (morale, leadership, policy, tools, coordination, reverse coordination, diversified response)",
    "Internal Survey: Top priorities for job satisfaction (multi-select, 14 options)",
    "Internal Survey: Top investments in people (multi-select, 10 options)",
    "Internal Survey: Training needs (multi-select, 15 options)",
    "Internal Survey: Role breakdown (Sworn Officer vs Professional Staff)",
    "Internal Survey: Tenure breakdown (0-5, 6-10, 11-20, 21+ years)",
    "Internal Survey: Open-ended response counts (19 questions) — counts only, not individual text",
    "External Survey: Community — safety rating, safety trend, responsiveness, staffing adequacy, effectiveness areas, crime problems, priorities",
    "External Survey: Business — safety rating, police visibility, crime types, priorities",
    "External Survey: Criminal Justice Partners — 4 partnership ratings, communication gaps",
    "External Survey: Government Partners — 4 coordination ratings, coordination gaps, strategic priorities",
    "External Survey: Nonprofit/Advocacy — 5 collaboration ratings, support areas, priorities",
    "External Survey: Respondent type breakdown",
  ];

  const excluded = [
    "Individual open-ended text responses (internal survey) — 19 questions with free-text answers are summarized by count only, not displayed in full to protect respondent anonymity",
    "Individual open-ended text responses (external survey) — free-text feedback fields excluded for the same reason",
    "Individual respondent IDs — stripped to protect anonymity",
    "Author names — excluded to protect respondent identity",
    "Submission timestamps — excluded as not strategically relevant",
    "Project field — internal metadata, not relevant",
    "Neighborhood-level breakdowns for community respondents — available in raw data but not aggregated here to keep the summary concise",
    "Individual business impact narratives — qualitative free-text excluded; crime types captured via multi-select",
    "Business type, size, and years in business — demographic detail excluded from strategic summary",
    "Criminal Justice Partner: operational improvement areas, emerging trends, training opportunities, single-change suggestions — open-ended text excluded",
    "Government Partner: single-change suggestions, additional feedback — open-ended text excluded",
    "Nonprofit: single-change suggestions, additional feedback, organization names — excluded for anonymity",
  ];

  cachedSummary = { internal, external, included, excluded };
  return cachedSummary;
}

const INTERNAL_OPEN_LABELS: Record<string, string> = {
  "How has your decision-making changed over the last five years? Are there decisions you feel more confident about, and are there areas where you feel more hesitation?": "Decision-Making Changes",
  "What would make you want to stay with SLCPD longer?": "What Would Make You Stay",
  "Is there anything else about morale or culture you'd like to share? ": "Morale & Culture",
  "If you'd like to elaborate on your ratings above, use the text box below:": "Rating Elaboration",
  "If you could fix one operational challenge that the department currently works around, what would it be and why?": "Top Operational Challenge",
  "If you could rewrite one department policy or procedure, which would it be and why?": "Policy to Rewrite",
  "What is the one thing you'd most like to see improved in the department?": "Top Improvement",
  "Any other thoughts on operations, policies, or tools?": "Operations & Tools Feedback",
  "How can the department better manage personnel allocations?": "Personnel Allocation Ideas",
  "Outside of your current unit, what additional resources or functions would help you do your job better?": "Additional Resources Needed",
  "Are there tasks currently being performed that could be handled by different personnel (sworn or professional staff)? If so, what are they?": "Task Reallocation Ideas",
  "Any other thoughts on staffing or resources?": "Staffing & Resources Feedback",
  "What solutions or innovations have you seen — inside or outside policing — that could help SLCPD address the challenges it faces today or in the next five years?": "Innovation & Solutions",
  "What capabilities does this department need more of in five years than it does today? What capabilities matter less?": "Future Capabilities",
  "If resources stayed flat, where should the department reallocate time, attention, or effort to have the biggest impact?": "Resource Reallocation",
  "What expectations placed on officers today are no longer realistic for the future of policing?": "Unrealistic Expectations",
  "What are we doing that looks productive but doesn't meaningfully improve outcomes?": "Unproductive Activities",
  "What uncomfortable conversations does this department need to have if it wants to move us closer to our mission?": "Uncomfortable Conversations",
  "Anything else you'd like leadership to hear?": "Message to Leadership",
};

const EXTERNAL_OPEN_FIELDS: { field: string; label: string; type?: string }[] = [
  { field: "What public safety challenges do you think will be most important for SLCPD to address in the coming years?", label: "Future Public Safety Challenges", type: "Community" },
  { field: "Any additional feedback for the department?", label: "Additional Feedback for Department", type: "Community" },
  { field: "How has crime impacted your business operations in the past year?", label: "Crime Impact on Business", type: "Business" },
  { field: "What specific safety resources or services would most benefit your business?", label: "Safety Resources for Business", type: "Business" },
  { field: "Any additional feedback for SLCPD about serving the business community?", label: "Business Community Feedback", type: "Business" },
  { field: "What operational areas need the most improvement?", label: "Operational Areas to Improve", type: "Criminal Justice" },
  { field: "What emerging trends should SLCPD prioritize over the next 3–5 years?", label: "Emerging Trends (3-5 Years)", type: "Criminal Justice" },
  { field: "What joint training opportunities would benefit both agencies?", label: "Joint Training Opportunities", type: "Criminal Justice" },
  { field: "What single change by SLCPD would have the greatest positive impact on the justice system?", label: "Single Change for Justice System", type: "Criminal Justice" },
  { field: "Any additional feedback?", label: "Additional Feedback (CJ Partners)" },
  { field: "What single change by SLCPD would most improve government collaboration?", label: "Single Change for Government Collaboration", type: "Government" },
  { field: "Any additional feedback?_1", label: "Additional Feedback (Government)", type: "Government" },
  { field: "What single change by SLCPD would most benefit the clients you help?", label: "Single Change for Nonprofit Clients", type: "Nonprofit" },
  { field: "What change(s) would most help you achieve your agency's goals? ", label: "Changes to Achieve Agency Goals", type: "Nonprofit" },
];

export function loadSurveyComments(): CommentGroup[] {
  if (cachedComments) return cachedComments;

  const internalPath = path.join(process.cwd(), "attached_assets", "Internal_2026-04-01_1775579044875.xlsx");
  const externalPath = path.join(process.cwd(), "attached_assets", "External_2026-04-01_1775579044876.xlsx");

  const internalWb = XLSX.readFile(internalPath);
  const internalData = XLSX.utils.sheet_to_json(internalWb.Sheets[internalWb.SheetNames[0]]);
  const externalWb = XLSX.readFile(externalPath);
  const externalData = XLSX.utils.sheet_to_json(externalWb.Sheets[externalWb.SheetNames[0]]);

  const groups: CommentGroup[] = [];

  for (const [question, shortLabel] of Object.entries(INTERNAL_OPEN_LABELS)) {
    const responses = internalData
      .map((r: any) => r[question])
      .filter((v: any) => v && typeof v === "string" && v.trim().length > 5)
      .map((v: any) => String(v).trim());
    if (responses.length > 0) {
      groups.push({ question, shortLabel, source: "internal", responses });
    }
  }

  const roleField = "Select the role that best describes you so we can ask the most relevant questions.";
  for (const ef of EXTERNAL_OPEN_FIELDS) {
    let subset = externalData;
    if (ef.type) {
      subset = externalData.filter((r: any) => (r[roleField] || "").includes(ef.type!));
    }
    const responses = subset
      .map((r: any) => r[ef.field])
      .filter((v: any) => v && typeof v === "string" && v.trim().length > 5)
      .map((v: any) => String(v).trim());
    if (responses.length > 0) {
      groups.push({ question: ef.field, shortLabel: ef.label, source: "external", respondentType: ef.type, responses });
    }
  }

  cachedComments = groups;
  return groups;
}
