import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ServiceFilters } from "@/components/service-filters"
import { ServiceGrid } from "@/components/service-grid"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function ServiceManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Service Management</h1>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add New Service
            </Button>
          </div>

          <ServiceFilters />
          <ServiceGrid />
        </main>
      </div>
    </div>
  )
}
