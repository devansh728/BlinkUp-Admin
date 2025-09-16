"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Download } from "lucide-react"

const categoryFilters = ["All", "Complaints", "Suggestions", "Questions", "Compliments"]

export function FeedbackFilters() {
  const [activeCategory, setActiveCategory] = useState("All")

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="Search feedback..." className="pl-10 bg-background" />
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {categoryFilters.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category)}
            className={
              activeCategory === category ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
            }
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  )
}
