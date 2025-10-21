"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Loader2, Download } from "lucide-react";

const POLICY_CATEGORIES = [
  "Data Protection and Privacy",
  "Access Control",
  "Incident Response",
  "Business Continuity",
  "Acceptable Use",
  "Password Management",
  "Encryption",
  "Network Security",
  "Vendor Management",
  "Asset Management",
  "Change Management",
  "Risk Management",
];

export default function PoliciesPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [specificRequirements, setSpecificRequirements] = useState("");
  const [generatedPolicy, setGeneratedPolicy] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [policyTitle, setPolicyTitle] = useState("");

  const handleGenerate = async () => {
    if (!selectedCategory) {
      alert("Please select a policy category");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/policies/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category: selectedCategory,
          companyName,
          industry,
          specificRequirements,
        }),
      });

      const data = await response.json();
      if (data.content) {
        setGeneratedPolicy(data.content);
        setPolicyTitle(`${selectedCategory} Policy`);
      }
    } catch (error) {
      console.error("Error generating policy:", error);
      alert("Failed to generate policy. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedPolicy], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${policyTitle.replace(/ /g, "_")}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleReset = () => {
    setGeneratedPolicy("");
    setPolicyTitle("");
    setSelectedCategory("");
    setCompanyName("");
    setIndustry("");
    setSpecificRequirements("");
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Policy Generator</h1>
        <p className="text-gray-600">Generate comprehensive security policies with AI assistance</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Policy Configuration</CardTitle>
            <CardDescription>Provide details to generate a tailored security policy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Policy Category *
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Select a category...</option>
                {POLICY_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <Input
                placeholder="Your Organization Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry
              </label>
              <Input
                placeholder="e.g., Healthcare, Finance, Technology"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specific Requirements
              </label>
              <Textarea
                placeholder="Any specific requirements, regulations, or considerations..."
                rows={4}
                value={specificRequirements}
                onChange={(e) => setSpecificRequirements(e.target.value)}
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Policy...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Policy
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Generated Policy Display */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{policyTitle || "Generated Policy"}</CardTitle>
                <CardDescription>
                  {generatedPolicy ? "Your AI-generated security policy" : "Policy will appear here"}
                </CardDescription>
              </div>
              {generatedPolicy && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleDownload}>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    Reset
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {generatedPolicy ? (
              <div className="prose max-w-none">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 max-h-[600px] overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans">
                    {generatedPolicy}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <FileText className="w-16 h-16 mb-4" />
                <p>Select a category and click Generate to create a policy</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
