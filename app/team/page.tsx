import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { TeamFilters } from "@/components/team-filters"
import { TeamTable } from "@/components/team-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function TeamManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Team Management</h1>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Team Member
            </Button>
          </div>

          <TeamFilters />
          <TeamTable />
        </main>
      </div>
    </div>
  )
}
