import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { orgName, boardGaps, desiredSkills, governanceExperience, diversityGoals } = await req.json();

  const prompt = `You are a nonprofit governance and board development expert. Design a comprehensive board recruitment strategy based on:

Organization: ${orgName || "N/A"}
Current Board Gaps: ${boardGaps || "N/A"}
Desired Skills & Expertise: ${desiredSkills || "N/A"}
Governance Experience Level: ${governanceExperience || "Mixed"}
Diversity Goals: ${diversityGoals || "General inclusion goals"}

Create a complete board recruitment strategy including:
1. Board Composition Analysis (current state vs. ideal)
2. Ideal Board Member Profiles (2-4 archetypes based on gaps and skills)
3. Skills Matrix Template (what each board seat should contribute)
4. Diversity & Inclusion Recruitment Strategy (specific outreach to underrepresented groups)
5. Recruitment Channels & Tactics (where to find diverse, skilled candidates)
6. Pipeline Development Plan (prospect research, initial outreach, cultivation)
7. Board Nomination Process (committee review, interviews, vote)
8. Board Member Onboarding Plan (orientation, mentorship, first 90 days)
9. Retention Strategy (how to keep great board members engaged)
10. Succession Planning
11. Timeline for Next Board Cycle

Be specific and actionable. Reference best practices in nonprofit governance.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
