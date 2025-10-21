"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckSquare, FileText, Shield } from "lucide-react";
import { complianceFrameworks } from "@/lib/compliance-data";

type Framework = keyof typeof complianceFrameworks;

export default function CompliancePage() {
  const [selectedFramework, setSelectedFramework] = useState<Framework>("SOC2");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const framework = complianceFrameworks[selectedFramework];

  const totalRequirements = framework.categories.reduce(
    (acc, cat) => acc + cat.requirements.length,
    0
  );

  const completedRequirements = Object.values(checkedItems).filter(Boolean).length;
  const completionPercentage = totalRequirements > 0
    ? Math.round((completedRequirements / totalRequirements) * 100)
    : 0;

  const handleCheckChange = (requirementId: string, checked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [requirementId]: checked }));
  };

  const handleNoteChange = (requirementId: string, note: string) => {
    setNotes((prev) => ({ ...prev, [requirementId]: note }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-600 bg-red-50 border-red-200";
      case "high":
        return "text-orange-600 bg-orange-50 border-orange-200";
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default:
        return "text-blue-600 bg-blue-50 border-blue-200";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Compliance Checklists</h1>
        <p className="text-gray-600">Track your compliance progress across different frameworks</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Overall Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{completionPercentage}%</div>
            <Progress value={completionPercentage} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {completedRequirements} / {totalRequirements}
            </div>
            <p className="text-xs text-gray-500 mt-1">Requirements</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Framework</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{framework.name}</div>
            <p className="text-xs text-gray-500 mt-1">Active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-indigo-600">{framework.categories.length}</div>
            <p className="text-xs text-gray-500 mt-1">Total</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Compliance Framework</CardTitle>
          <CardDescription>Select a framework and track your compliance requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedFramework} onValueChange={(value) => setSelectedFramework(value as Framework)}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="SOC2">SOC 2</TabsTrigger>
              <TabsTrigger value="HIPAA">HIPAA</TabsTrigger>
              <TabsTrigger value="GDPR">GDPR</TabsTrigger>
              <TabsTrigger value="ISO27001">ISO 27001</TabsTrigger>
            </TabsList>

            {(Object.keys(complianceFrameworks) as Framework[]).map((frameworkKey) => (
              <TabsContent key={frameworkKey} value={frameworkKey} className="mt-6">
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">
                    {complianceFrameworks[frameworkKey].name}
                  </h3>
                  <p className="text-sm text-blue-700">
                    {complianceFrameworks[frameworkKey].description}
                  </p>
                </div>

                <div className="space-y-6">
                  {complianceFrameworks[frameworkKey].categories.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-600" />
                        {category.name}
                      </h3>

                      <div className="space-y-4">
                        {category.requirements.map((requirement) => (
                          <div
                            key={requirement.id}
                            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox
                                id={requirement.id}
                                checked={checkedItems[requirement.id] || false}
                                onCheckedChange={(checked) =>
                                  handleCheckChange(requirement.id, checked as boolean)
                                }
                                className="mt-1"
                              />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <label
                                    htmlFor={requirement.id}
                                    className="font-medium text-gray-900 cursor-pointer"
                                  >
                                    {requirement.title}
                                  </label>
                                  <span
                                    className={`px-2 py-0.5 text-xs font-medium rounded border ${getPriorityColor(
                                      requirement.priority
                                    )}`}
                                  >
                                    {requirement.priority.toUpperCase()}
                                  </span>
                                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                                    {requirement.id}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-600 mb-3">{requirement.description}</p>

                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Evidence / Notes
                                  </label>
                                  <Textarea
                                    placeholder="Document evidence of compliance, implementation details, or notes..."
                                    rows={2}
                                    value={notes[requirement.id] || ""}
                                    onChange={(e) => handleNoteChange(requirement.id, e.target.value)}
                                    className="text-sm"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-end gap-3">
                  <Button variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                  <Button>
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Save Progress
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
