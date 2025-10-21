"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BarChart3, Loader2, AlertCircle, TrendingUp, FileText } from "lucide-react";

const FRAMEWORKS = ["SOC2", "HIPAA", "GDPR", "ISO27001"];
const COMPANY_SIZES = ["1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500+ employees"];

export default function GapAnalysisPage() {
  const [framework, setFramework] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [industry, setIndustry] = useState("");
  const [currentControls, setCurrentControls] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!framework || !companySize || !industry) {
      alert("Please fill in all required fields");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/gap-analysis/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          framework,
          companySize,
          industry,
          currentControls,
        }),
      });

      const data = await response.json();
      if (data.analysis) {
        setAnalysis(data.analysis);
      }
    } catch (error) {
      console.error("Error generating gap analysis:", error);
      alert("Failed to generate gap analysis. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setAnalysis("");
    setFramework("");
    setCompanySize("");
    setIndustry("");
    setCurrentControls("");
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Compliance Gap Analysis</h1>
        <p className="text-gray-600">Identify compliance gaps and receive actionable recommendations</p>
      </div>

      {!analysis ? (
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Start Gap Analysis</CardTitle>
              <CardDescription>
                Provide information about your organization to receive a comprehensive compliance gap analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Framework Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Compliance Framework *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {FRAMEWORKS.map((fw) => (
                    <button
                      key={fw}
                      onClick={() => setFramework(fw)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        framework === fw
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-semibold text-gray-900">{fw}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Company Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Size *
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                >
                  <option value="">Select company size...</option>
                  {COMPANY_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              {/* Industry */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Healthcare, Finance, SaaS, E-commerce"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>

              {/* Current Controls */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Security Controls
                </label>
                <Textarea
                  placeholder="Describe your current security controls, tools, and processes (e.g., firewall, antivirus, password policies, backups, encryption, employee training, etc.)"
                  rows={6}
                  value={currentControls}
                  onChange={(e) => setCurrentControls(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Provide as much detail as possible for a more accurate analysis
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">About Gap Analysis</h4>
                    <p className="text-sm text-blue-700">
                      This AI-powered analysis will assess your current compliance posture, identify gaps,
                      and provide prioritized recommendations to achieve compliance with your selected framework.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing Compliance Gaps...
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Generate Gap Analysis
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Header with Actions */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{framework} Gap Analysis Report</CardTitle>
                  <CardDescription>
                    Comprehensive compliance assessment for {industry} industry
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleReset}>
                    New Analysis
                  </Button>
                  <Button variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Analysis Results */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <CardTitle>Analysis Results</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans">
                    {analysis}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Items */}
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
              <CardDescription>Recommended actions based on this analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <ActionItem
                  title="Review Critical Findings"
                  description="Address high-priority gaps identified in the analysis"
                  priority="critical"
                />
                <ActionItem
                  title="Create Implementation Plan"
                  description="Develop a roadmap based on the prioritized recommendations"
                  priority="high"
                />
                <ActionItem
                  title="Allocate Resources"
                  description="Assign team members and budget for compliance initiatives"
                  priority="medium"
                />
                <ActionItem
                  title="Begin Quick Wins"
                  description="Start with low-effort, high-impact improvements"
                  priority="medium"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function ActionItem({ title, description, priority }: { title: string; description: string; priority: string }) {
  const getPriorityColor = (p: string) => {
    switch (p) {
      case "critical":
        return "bg-red-100 border-red-300 text-red-700";
      case "high":
        return "bg-orange-100 border-orange-300 text-orange-700";
      default:
        return "bg-blue-100 border-blue-300 text-blue-700";
    }
  };

  return (
    <div className={`p-4 rounded-lg border-2 ${getPriorityColor(priority)}`}>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-sm">{description}</p>
    </div>
  );
}
