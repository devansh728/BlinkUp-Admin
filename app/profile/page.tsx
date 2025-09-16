import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ProfileCard } from "@/components/profile-card"
import { SettingsTabs } from "@/components/settings-tabs"
import { SystemStats } from "@/components/system-stats"

export default function AdminProfilePage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Admin Profile & Settings</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              <ProfileCard />
              <SystemStats />
            </div>
            <div className="lg:col-span-2">
              <SettingsTabs />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
