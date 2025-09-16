import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardCharts } from "@/components/dashboard-charts"
import { RecentActivity } from "@/components/recent-activity"
import { RequestsStatus } from "@/components/requests-status"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
          </div>

          <DashboardStats />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DashboardCharts />
            <RequestsStatus />
          </div>

          <RecentActivity />
        </main>
      </div>
    </div>
  )
}
