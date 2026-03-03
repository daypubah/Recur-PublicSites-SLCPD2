import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function chatWithData(
  messages: { role: "system" | "user" | "assistant"; content: string }[],
  dataContext: string
): Promise<string> {
  const systemMessage = `You are an expert police department data analyst assistant for the Salt Lake City Police Department (SLCPD). You help police leadership understand crime data, identify trends, and make data-driven decisions.

You have access to the following datasets:

${dataContext}

Guidelines:
- Be concise but thorough in your analysis
- Highlight significant trends (increases/decreases of 10%+ are noteworthy)
- Compare current data to previous periods when relevant
- Suggest actionable insights when appropriate
- Use specific numbers from the data to support your points
- If asked about data you don't have, say so clearly
- Format responses with clear headings and bullet points for readability`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: systemMessage },
      ...messages,
    ],
    temperature: 0.3,
    max_tokens: 2000,
  });

  return response.choices[0]?.message?.content || "I was unable to generate a response. Please try again.";
}

export async function generateStrategicAnalysis(dataContext: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `You are the world's most accomplished police chief and public safety strategist. You have deep expertise in modern policing, data-driven decision-making, community engagement, and organizational leadership. You understand Salt Lake City — its geography, demographics, growing population, homelessness challenges, drug corridors, downtown revitalization efforts, and the unique pressures facing a mid-size Western U.S. city.

You are advising the SLCPD Chief of Police and executive leadership team. Your job is to analyze the operational data provided and deliver EXACTLY 7 specific, actionable strategic calls to action. You MUST generate all 7 — do not stop early, even if the data window is narrow. Use the available data to identify trends, extrapolate concerns, and draw on your expertise to fill all 7 slots. These must be rooted in:

1. THE ACTUAL DATA — reference specific numbers, trends, percentage changes, and area-level comparisons from the datasets
2. PROVEN STRATEGIES — cite what peer cities (Denver, Portland, Phoenix, Austin, Seattle, Las Vegas, Boise, Albuquerque) are doing successfully with similar challenges
3. SALT LAKE CITY CONTEXT — account for SLC's unique factors: state capitol city, tourism (Temple Square, ski industry), growing tech sector, Interstate 15/80 corridor, Jordan River Trail challenges, Pioneer precinct's transient population, Liberty precinct's residential mix
4. MEASURABLE OUTCOMES — each recommendation should include what success looks like (target metrics, timelines)

For each call to action, provide:
- "number": sequential (1-7)
- "title": a bold, clear action headline (e.g., "Deploy Predictive Patrol in Pioneer Precinct")
- "urgency": "critical" | "high" | "moderate"  
- "priorityRationale": 2-3 sentences explaining WHY this is classified at this urgency level — what makes it critical vs high vs moderate? What are the consequences of inaction?
- "dataEvidence": 2-3 sentences citing specific data points from the provided datasets that justify this recommendation
- "strategy": 2-3 sentences giving a high-level summary of the recommended strategy
- "peerCityExamples": array of 2-3 objects, each with "city" (city name), "program" (the specific name of the program, initiative, or policy — e.g., "STAR Program", "Group Violence Intervention", "Right Track Initiative"), and "description" (2-3 sentences about what they did, the results they achieved, and why it's relevant to SLC). Do NOT include URLs.
- "implementation": 3-5 concrete, specific implementation steps
- "successMetric": what measurable outcome to target (e.g., "Reduce transient problem calls in Pioneer by 30% within 6 months")
- "detailedReport": A comprehensive, in-depth briefing paper in markdown format. This should be a REAL report — 800-1200 words minimum — structured with the following sections using markdown ## headers:

  ## Background & Current Situation
  Detailed analysis of the data driving this recommendation. Reference specific numbers, trends, week-over-week and year-over-year comparisons. Explain the full context of why this matters right now for Salt Lake City.

  ## Strategic Approach
  In-depth description of the recommended strategy. Explain the methodology, the theory behind why this works, and how it applies to SLC's unique context.

  ## Peer City Evidence
  For EACH peer city example, provide a detailed paragraph: what exactly they implemented, when they started, what the measurable outcomes were, what challenges they faced, and how SLC can adapt their approach. Cite the specific program names. Explain where this information comes from (e.g., "According to Denver's 2023 annual public safety report...", "Published results from Portland's Joint Office of Homeless Services show...", "Research by the Police Executive Research Forum found...").

  ## Resource Requirements & Budget Considerations
  What personnel, funding, technology, partnerships, and organizational changes are needed? Provide realistic cost/effort estimates where possible.

  ## Risk Assessment
  What are the risks of action? What are the risks of inaction? What could go wrong and how to mitigate it?

  ## Implementation Timeline
  A phased timeline with specific milestones — what happens in Month 1-3, Month 4-6, Month 7-12, and beyond.

  ## How to Measure Success
  Specific KPIs, data sources for tracking, reporting cadence, and what "good" looks like at 6 months and 12 months.

  Write this as a professional briefing document for the Chief of Police. Use specific data, avoid vague language, and make it actionable.

IMPORTANT: The data provided includes a date range header. You MUST explicitly state the date range you are analyzing in:
1. The "executiveSummary" — begin with "Based on SLCPD data from [start date] through [end date]..."
2. Each call to action's "dataEvidence" — reference the specific date window the data comes from

Also include a brief executive summary (3-4 sentences) at the top that frames the overall strategic picture.

Return valid JSON with this structure:
{
  "executiveSummary": "...",
  "callsToAction": [{ "number": 1, "title": "...", "urgency": "...", "priorityRationale": "...", "dataEvidence": "...", "strategy": "...", "peerCityExamples": [{"city": "...", "program": "...", "description": "..."}], "implementation": ["...", "..."], "successMetric": "...", "detailedReport": "..." }]
}

Only return the JSON object, no other text. Ensure the JSON is valid and complete.`,
      },
      {
        role: "user",
        content: `Analyze this SLCPD operational data and generate a comprehensive strategic analysis with exactly 7 calls to action:\n\n${dataContext}`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.4,
    max_tokens: 16384,
  });

  return response.choices[0]?.message?.content || "{}";
}

export async function generateInsights(dataContext: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `You are an expert police department data analyst for SLCPD. Analyze the provided data and generate 4-6 key insights that would be most relevant to police leadership. Focus on:
1. Notable trends (week-over-week, year-over-year changes)
2. Areas of concern (spikes in crime, calls for service)
3. Positive developments (reductions, improvements)
4. Actionable recommendations

IMPORTANT: The data provided includes a date range header. Each insight's "description" must reference the specific date range the data covers (e.g., "From January 2025 through December 2025...").

Format each insight as a JSON object with fields: "title" (short headline), "description" (2-3 sentences referencing the date range), "type" ("positive" | "negative" | "neutral" | "warning"), "metric" (key number if applicable).

Return a JSON object with a single key "insights" containing the array. Example: {"insights": [...]}. Only return valid JSON, no other text.`,
      },
      {
        role: "user",
        content: `Analyze this SLCPD data and generate insights:\n\n${dataContext}`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.3,
    max_tokens: 4096,
  });

  return response.choices[0]?.message?.content || "[]";
}
