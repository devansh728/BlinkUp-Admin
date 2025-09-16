"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const filters = ["All", "Painters", "Cleaners", "Renovation", "Interior", "Electricians", "Plumbers", "Carpenters"]

export function TeamFilters() {
  const [activeFilter, setActiveFilter] = useState("All")

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="Search team members..." className="pl-10 bg-background" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button
            key={filter}
            variant={activeFilter === filter ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter(filter)}
            className={
              activeFilter === filter ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
            }
          >
            {filter}
          </Button>
        ))}
      </div>
    </div>
  )
}
