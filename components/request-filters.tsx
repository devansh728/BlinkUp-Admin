"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"

const statusFilters = ["All", "New", "Assigned", "In Progress", "Completed", "Cancelled"]

export function RequestFilters() {
  const [activeStatus, setActiveStatus] = useState("All")

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="Search requests..." className="pl-10 bg-background" />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {statusFilters.map((status) => (
          <Button
            key={status}
            variant={activeStatus === status ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveStatus(status)}
            className={
              activeStatus === status ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
            }
          >
            {status}
          </Button>
        ))}
      </div>
    </div>
  )
}
