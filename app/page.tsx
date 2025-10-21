import Link from "next/link";
import { Shield, FileText, CheckSquare, AlertTriangle, MessageSquare, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Shield className="w-20 h-20 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            vCISO Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI-Powered Virtual Chief Information Security Officer for Startups and SMBs
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16">
          <FeatureCard
            icon={<FileText className="w-10 h-10 text-blue-600" />}
            title="Policy Generation"
            description="Generate comprehensive security policies tailored to your business needs with AI assistance."
          />
          <FeatureCard
            icon={<CheckSquare className="w-10 h-10 text-green-600" />}
            title="Compliance Checklists"
            description="Stay compliant with SOC2, HIPAA, GDPR, and ISO27001 frameworks using guided checklists."
          />
          <FeatureCard
            icon={<AlertTriangle className="w-10 h-10 text-orange-600" />}
            title="Incident Response"
            description="Access ready-to-use incident response playbooks for common security scenarios."
          />
          <FeatureCard
            icon={<BarChart3 className="w-10 h-10 text-purple-600" />}
            title="Gap Analysis"
            description="Identify compliance gaps and receive actionable recommendations to close them."
          />
          <FeatureCard
            icon={<MessageSquare className="w-10 h-10 text-indigo-600" />}
            title="AI vCISO Assistant"
            description="Chat with your AI-powered virtual CISO for expert security guidance anytime."
          />
          <FeatureCard
            icon={<Shield className="w-10 h-10 text-cyan-600" />}
            title="Expert Guidance"
            description="Get professional cybersecurity advice tailored to your organization's maturity level."
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2024 vCISO Platform. Empowering businesses with AI-driven security.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
