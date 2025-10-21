"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertTriangle, CheckCircle2, Clock, Shield } from "lucide-react";
import { incidentPlaybooks } from "@/lib/incident-playbooks";

export default function IncidentsPage() {
  const [selectedPlaybook, setSelectedPlaybook] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const playbook = selectedPlaybook
    ? incidentPlaybooks.find((p) => p.id === selectedPlaybook)
    : null;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "CRITICAL":
        return "text-red-600 bg-red-50 border-red-200";
      case "HIGH":
        return "text-orange-600 bg-orange-50 border-orange-200";
      case "MEDIUM":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default:
        return "text-blue-600 bg-blue-50 border-blue-200";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Incident Response Playbooks</h1>
        <p className="text-gray-600">Pre-built playbooks for common security incidents</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Playbook List */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Available Playbooks</CardTitle>
              <CardDescription>Select a playbook to view details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {incidentPlaybooks.map((pb) => (
                <button
                  key={pb.id}
                  onClick={() => {
                    setSelectedPlaybook(pb.id);
                    setCheckedItems({});
                  }}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedPlaybook === pb.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{pb.title}</h3>
                    <AlertTriangle
                      className={`w-5 h-5 ${
                        pb.severity === "CRITICAL" ? "text-red-500" : "text-orange-500"
                      }`}
                    />
                  </div>
                  <p className="text-sm text-gray-600">{pb.category}</p>
                  <span
                    className={`inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded border ${getSeverityColor(
                      pb.severity
                    )}`}
                  >
                    {pb.severity}
                  </span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Playbook Details */}
        <div className="lg:col-span-2">
          {playbook ? (
            <div className="space-y-6">
              {/* Overview */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl">{playbook.title}</CardTitle>
                      <CardDescription className="mt-2">{playbook.description}</CardDescription>
                    </div>
                    <span
                      className={`px-3 py-1 text-sm font-medium rounded border ${getSeverityColor(
                        playbook.severity
                      )}`}
                    >
                      {playbook.severity}
                    </span>
                  </div>
                </CardHeader>
              </Card>

              {/* Response Steps */}
              <Card>
                <CardHeader>
                  <CardTitle>Response Steps</CardTitle>
                  <CardDescription>Follow these phases in order during an incident</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {playbook.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="border-l-4 border-blue-500 pl-4">
                      <h3 className="font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
                        <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                          {stepIndex + 1}
                        </span>
                        {step.phase}
                      </h3>
                      <ul className="space-y-2">
                        {step.actions.map((action, actionIndex) => (
                          <li key={actionIndex} className="flex items-start gap-2 text-gray-700">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Roles & Responsibilities */}
              <Card>
                <CardHeader>
                  <CardTitle>Roles & Responsibilities</CardTitle>
                  <CardDescription>Key stakeholders and their responsibilities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {playbook.roles.map((role, roleIndex) => (
                      <div key={roleIndex} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-gray-900">{role.role}</h4>
                          <p className="text-sm text-gray-600">{role.responsibility}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Incident Checklist */}
              <Card>
                <CardHeader>
                  <CardTitle>Incident Response Checklist</CardTitle>
                  <CardDescription>Track your progress through the incident response</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {playbook.checklist.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                      >
                        <Checkbox
                          id={`checklist-${itemIndex}`}
                          checked={checkedItems[`checklist-${itemIndex}`] || false}
                          onCheckedChange={(checked) =>
                            setCheckedItems((prev) => ({
                              ...prev,
                              [`checklist-${itemIndex}`]: checked as boolean,
                            }))
                          }
                        />
                        <label
                          htmlFor={`checklist-${itemIndex}`}
                          className="flex-1 text-gray-700 cursor-pointer"
                        >
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <span className="font-medium text-blue-900">Progress</span>
                      </div>
                      <span className="text-blue-600 font-semibold">
                        {Object.values(checkedItems).filter(Boolean).length} /{" "}
                        {playbook.checklist.length}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Print Playbook</Button>
                <Button>Create Incident Report</Button>
              </div>
            </div>
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <CardContent className="text-center">
                <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Playbook Selected</h3>
                <p className="text-gray-600">Select a playbook from the list to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
