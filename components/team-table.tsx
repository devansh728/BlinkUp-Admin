"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MoreHorizontal, Eye, Edit, UserPlus, Star } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const teamMembers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Senior Painter",
    specialization: "Wall Painting, Texture Finish",
    currentTasks: 3,
    status: "Available",
    rating: "4.8",
    assignedServices: ["Interior Painting", "Wall Texture"],
    phone: "+91 98765 43210",
    experience: "8 years",
  },
  {
    id: 2,
    name: "Suresh Patel",
    role: "Cleaning Supervisor",
    specialization: "Deep Cleaning, Office Cleaning",
    currentTasks: 2,
    status: "On Task",
    rating: "4.5",
    assignedServices: ["Deep Cleaning", "Office Cleaning"],
    phone: "+91 97654 32109",
    experience: "5 years",
  },
  {
    id: 3,
    name: "Ankit Singh",
    role: "Renovation Expert",
    specialization: "Kitchen Renovation, Bathroom Remodeling",
    currentTasks: 4,
    status: "Limited Availability",
    rating: "4.9",
    assignedServices: ["Kitchen Renovation", "Bathroom Remodeling"],
    phone: "+91 96543 21098",
    experience: "12 years",
  },
  {
    id: 4,
    name: "Priya Sharma",
    role: "Interior Designer",
    specialization: "Home Decor, Color Consultation",
    currentTasks: 1,
    status: "Available",
    rating: "4.7",
    assignedServices: ["Interior Design", "Color Consultation"],
    phone: "+91 95432 10987",
    experience: "6 years",
  },
  {
    id: 5,
    name: "Vikram Mehta",
    role: "Electrician",
    specialization: "Wiring, Fixture Installation",
    currentTasks: 3,
    status: "On Task",
    rating: "4.6",
    assignedServices: ["Electrical Work", "Fixture Installation"],
    phone: "+91 94321 09876",
    experience: "10 years",
  },
]

export function TeamTable() {
  const [sortBy, setSortBy] = useState<string>("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-800 border-green-200"
      case "On Task":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Limited Availability":
        return "bg-orange-100 text-orange-800 border-orange-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Team Members</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-card-foreground">{member.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-foreground">{member.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-primary">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.specialization}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Experience: {member.experience}</span>
                    <span>Current Tasks: {member.currentTasks}</span>
                    <span>{member.phone}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge className={getStatusColor(member.status)}>{member.status}</Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="h-4 w-4 mr-2" />
                      View Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Assign Task
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {teamMembers.length} team members</span>
            <div className="flex items-center gap-4">
              <span>Available: {teamMembers.filter((m) => m.status === "Available").length}</span>
              <span>On Task: {teamMembers.filter((m) => m.status === "On Task").length}</span>
              <span>Limited: {teamMembers.filter((m) => m.status === "Limited Availability").length}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
