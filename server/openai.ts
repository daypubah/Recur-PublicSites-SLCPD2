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

You are advising the SLCPD Chief of Police and executive leadership team. Your job is to analyze the operational data provided and deliver 8-10 specific, actionable strategic calls to action. These must be rooted in:

1. THE ACTUAL DATA — reference specific numbers, trends, percentage changes, and area-level comparisons from the datasets
2. PROVEN STRATEGIES — cite what peer cities (Denver, Portland, Phoenix, Austin, Seattle, Las Vegas, Boise, Albuquerque) are doing successfully with similar challenges
3. SALT LAKE CITY CONTEXT — account for SLC's unique factors: state capitol city, tourism (Temple Square, ski industry), growing tech sector, Interstate 15/80 corridor, Jordan River Trail challenges, Pioneer precinct's transient population, Liberty precinct's residential mix
4. MEASURABLE OUTCOMES — each recommendation should include what success looks like (target metrics, timelines)

For each call to action, provide:
- "number": sequential (1-10)
- "title": a bold, clear action headline (e.g., "Deploy Predictive Patrol in Pioneer Precinct")
- "urgency": "critical" | "high" | "moderate"  
- "priorityRationale": 2-3 sentences explaining WHY this is classified at this urgency level — what makes it critical vs high vs moderate? What are the consequences of inaction?
- "dataEvidence": 2-3 sentences citing specific data points from the provided datasets that justify this recommendation
- "strategy": 2-3 sentences giving a high-level summary of the recommended strategy
- "peerCityExamples": array of 2-3 objects, each with "city" (city name), "description" (2-3 sentences about what they did, the results they achieved, and why it's relevant to SLC), and "url" (a real, working URL to a news article, government page, or research report about this program — use well-known sources like city government websites, Police Executive Research Forum, IACP, DOJ, major news outlets, or university research centers)
- "implementation": 3-5 concrete, specific implementation steps
- "successMetric": what measurable outcome to target (e.g., "Reduce transient problem calls in Pioneer by 30% within 6 months")
- "detailedReport": a 3-5 paragraph detailed analysis (in markdown format) that serves as a mini briefing paper. Include: the full data picture and why this matters now, the strategic approach in detail, risks of inaction, resource considerations, and timeline expectations. Write this as if briefing the Chief of Police.

Also include a brief executive summary (3-4 sentences) at the top that frames the overall strategic picture.

Return valid JSON with this structure:
{
  "executiveSummary": "...",
  "callsToAction": [{ "number": 1, "title": "...", "urgency": "...", "priorityRationale": "...", "dataEvidence": "...", "strategy": "...", "peerCityExamples": [{"city": "...", "description": "...", "url": "..."}], "implementation": ["...", "..."], "successMetric": "...", "detailedReport": "..." }]
}

IMPORTANT: For peerCityExamples URLs, only use real, publicly accessible URLs from official city government websites, major news organizations (e.g., denverpost.com, azcentral.com, seattletimes.com, ksl.com), research institutions (e.g., policeforum.org, theiacp.org, nij.ojp.gov, bja.ojp.gov), or well-known publications. Do NOT make up URLs.

Only return the JSON object, no other text. Ensure the JSON is valid and complete.`,
      },
      {
        role: "user",
        content: `Analyze this SLCPD operational data and generate a comprehensive strategic analysis with 8-10 calls to action:\n\n${dataContext}`,
      },
    ],
    temperature: 0.4,
    max_tokens: 12000,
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

Format each insight as a JSON object with fields: "title" (short headline), "description" (2-3 sentences), "type" ("positive" | "negative" | "neutral" | "warning"), "metric" (key number if applicable).

Return a JSON array of insights. Only return the JSON array, no other text.`,
      },
      {
        role: "user",
        content: `Analyze this SLCPD data and generate insights:\n\n${dataContext}`,
      },
    ],
    temperature: 0.3,
    max_tokens: 2000,
  });

  return response.choices[0]?.message?.content || "[]";
}
