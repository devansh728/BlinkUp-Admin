import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { FeedbackFilters } from "@/components/feedback-filters"
import { FeedbackTable } from "@/components/feedback-table"
import { FeedbackStats } from "@/components/feedback-stats"

export default function FeedbackPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Client Feedback & Queries</h1>
          </div>

          <FeedbackStats />
          <FeedbackFilters />
          <FeedbackTable />
        </main>
      </div>
    </div>
  )
}
