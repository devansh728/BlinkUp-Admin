import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { RequestFilters } from "@/components/request-filters"
import { RequestTable } from "@/components/request-table"
import { RequestStats } from "@/components/request-stats"

export default function ClientRequestsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Client Service Requests</h1>
          </div>

          <RequestStats />
          <RequestFilters />
          <RequestTable />
        </main>
      </div>
    </div>
  )
}
