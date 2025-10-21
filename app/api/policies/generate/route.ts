import { NextRequest, NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/anthropic";

export async function POST(req: NextRequest) {
  try {
    const { category, companyName, industry, specificRequirements } = await req.json();

    const systemPrompt = `You are an expert cybersecurity professional and Chief Information Security Officer (CISO) with deep knowledge of security policies, compliance frameworks, and industry best practices. Your role is to generate comprehensive, professional security policies that are tailored to the organization's needs.`;

    const userPrompt = `Generate a comprehensive security policy document for the following:

Category: ${category}
Company Name: ${companyName || "The Organization"}
Industry: ${industry || "General"}
Specific Requirements: ${specificRequirements || "Standard best practices"}

The policy should include:
1. Purpose and Scope
2. Policy Statement
3. Responsibilities
4. Specific Requirements and Controls
5. Enforcement and Compliance
6. Review and Updates
7. Related Policies and Standards

Format the policy professionally with clear sections and subsections. Make it specific, actionable, and aligned with industry best practices and common compliance frameworks (SOC2, ISO27001, NIST).`;

    const policyContent = await generateWithClaude(userPrompt, systemPrompt);

    return NextResponse.json({ content: policyContent });
  } catch (error) {
    console.error("Error generating policy:", error);
    return NextResponse.json(
      { error: "Failed to generate policy" },
      { status: 500 }
    );
  }
}
