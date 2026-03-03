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
