import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, CheckSquare, AlertTriangle, BarChart3, MessageSquare, Shield } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to vCISO Platform</h1>
        <p className="text-gray-600">Your AI-powered cybersecurity compliance solution</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard
          href="/dashboard/policies"
          icon={<FileText className="w-8 h-8 text-blue-600" />}
          title="Policy Generator"
          description="Create comprehensive security policies with AI assistance"
          count="0 policies"
        />
        <DashboardCard
          href="/dashboard/compliance"
          icon={<CheckSquare className="w-8 h-8 text-green-600" />}
          title="Compliance Checklists"
          description="Track compliance with SOC2, HIPAA, GDPR, and ISO27001"
          count="0% complete"
        />
        <DashboardCard
          href="/dashboard/incidents"
          icon={<AlertTriangle className="w-8 h-8 text-orange-600" />}
          title="Incident Response"
          description="Access playbooks and track security incidents"
          count="0 active"
        />
        <DashboardCard
          href="/dashboard/gap-analysis"
          icon={<BarChart3 className="w-8 h-8 text-purple-600" />}
          title="Gap Analysis"
          description="Identify and address compliance gaps"
          count="No analysis"
        />
        <DashboardCard
          href="/dashboard/chat"
          icon={<MessageSquare className="w-8 h-8 text-indigo-600" />}
          title="AI vCISO Assistant"
          description="Get expert security guidance anytime"
          count="Ask anything"
        />
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-lg">Security Score</CardTitle>
            <CardDescription>Overall compliance health</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">0%</div>
            <p className="text-sm text-gray-600 mt-2">Start by running a gap analysis</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>Follow these steps to secure your organization</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">1</span>
                <div>
                  <p className="font-medium text-gray-900">Run a Gap Analysis</p>
                  <p className="text-sm text-gray-600">Identify your current compliance status and gaps</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">2</span>
                <div>
                  <p className="font-medium text-gray-900">Generate Security Policies</p>
                  <p className="text-sm text-gray-600">Create tailored policies for your organization</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">3</span>
                <div>
                  <p className="font-medium text-gray-900">Complete Compliance Checklists</p>
                  <p className="text-sm text-gray-600">Work through framework-specific requirements</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">4</span>
                <div>
                  <p className="font-medium text-gray-900">Set up Incident Response</p>
                  <p className="text-sm text-gray-600">Prepare playbooks for security incidents</p>
                </div>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DashboardCard({ href, icon, title, description, count }: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  count: string;
}) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardHeader>
          <div className="mb-4">{icon}</div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm font-medium text-gray-600">{count}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
