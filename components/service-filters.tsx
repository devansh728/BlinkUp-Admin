"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin } from "lucide-react"

const cityFilters = ["All Cities", "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai"]

export function ServiceFilters() {
  const [activeCity, setActiveCity] = useState("All Cities")

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="Search services..." className="pl-10 bg-background" />
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">Filter by location:</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {cityFilters.map((city) => (
          <Button
            key={city}
            variant={activeCity === city ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCity(city)}
            className={activeCity === city ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}
          >
            {city}
          </Button>
        ))}
      </div>
    </div>
  )
}
