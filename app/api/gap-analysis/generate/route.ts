import { NextRequest, NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/anthropic";

export async function POST(req: NextRequest) {
  try {
    const { framework, companySize, industry, currentControls } = await req.json();

    const systemPrompt = `You are an expert cybersecurity compliance auditor and vCISO with deep knowledge of compliance frameworks including SOC2, HIPAA, GDPR, and ISO27001. Your role is to conduct thorough gap analyses and provide actionable recommendations.`;

    const userPrompt = `Conduct a compliance gap analysis for the following organization:

Framework: ${framework}
Company Size: ${companySize}
Industry: ${industry}
Current Security Controls: ${currentControls || "Limited or basic controls in place"}

Please provide a comprehensive gap analysis that includes:

1. OVERALL ASSESSMENT
   - Compliance readiness score (0-100)
   - Current maturity level (Initial, Developing, Defined, Managed, Optimized)
   - Summary of overall posture

2. KEY FINDINGS (5-10 findings)
   For each finding:
   - Area/Control being assessed
   - Current state
   - Gap identified
   - Risk level (Critical, High, Medium, Low)

3. PRIORITIZED RECOMMENDATIONS (10-15 recommendations)
   For each recommendation:
   - Control/area to address
   - Specific action items
   - Priority (Critical, High, Medium, Low)
   - Estimated effort (Low, Medium, High)
   - Expected impact

4. IMPLEMENTATION ROADMAP
   - Quick wins (0-30 days)
   - Short-term (1-3 months)
   - Medium-term (3-6 months)
   - Long-term (6-12 months)

5. COMPLIANCE METRICS
   - Current compliance percentage
   - Target compliance percentage
   - Estimated time to compliance
   - Resource requirements

Format the response in clear sections with specific, actionable guidance tailored to the ${framework} framework and ${industry} industry.`;

    const analysis = await generateWithClaude(userPrompt, systemPrompt);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Error generating gap analysis:", error);
    return NextResponse.json(
      { error: "Failed to generate gap analysis" },
      { status: 500 }
    );
  }
}
