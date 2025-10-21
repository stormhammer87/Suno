import Link from "next/link";
import { Shield, FileText, CheckSquare, AlertTriangle, BarChart3, MessageSquare, Home } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200">
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">vCISO Platform</span>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          <NavLink href="/dashboard" icon={<Home className="w-5 h-5" />}>
            Dashboard
          </NavLink>
          <NavLink href="/dashboard/policies" icon={<FileText className="w-5 h-5" />}>
            Policy Generator
          </NavLink>
          <NavLink href="/dashboard/compliance" icon={<CheckSquare className="w-5 h-5" />}>
            Compliance Checklists
          </NavLink>
          <NavLink href="/dashboard/incidents" icon={<AlertTriangle className="w-5 h-5" />}>
            Incident Response
          </NavLink>
          <NavLink href="/dashboard/gap-analysis" icon={<BarChart3 className="w-5 h-5" />}>
            Gap Analysis
          </NavLink>
          <NavLink href="/dashboard/chat" icon={<MessageSquare className="w-5 h-5" />}>
            AI vCISO Assistant
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
    >
      {icon}
      <span className="font-medium">{children}</span>
    </Link>
  );
}
