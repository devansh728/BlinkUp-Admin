"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MoreHorizontal, Eye, UserPlus, Phone, Calendar, MapPin, DollarSign } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const requests = [
  {
    id: 101,
    client: "Amit Sharma",
    service: "3BHK Painting",
    location: "Mumbai, Andheri",
    date: "2023-05-15",
    budget: "₹45,000",
    status: "New",
    assignedTo: "Unassigned",
    contact: "+91 98765 43210",
    details: "Full interior painting with premium paints. Client prefers neutral colors.",
    priority: "Medium",
    requestDate: "2023-05-15",
  },
  {
    id: 102,
    client: "Priya Patel",
    service: "Office Deep Cleaning",
    location: "Bangalore, Koramangala",
    date: "2023-05-14",
    budget: "₹18,000",
    status: "Assigned",
    assignedTo: "Suresh Patel",
    contact: "+91 97654 32109",
    details: "2000 sq ft office space, need sanitization and deep cleaning.",
    priority: "High",
    requestDate: "2023-05-14",
  },
  {
    id: 103,
    client: "Rahul Mehta",
    service: "Kitchen Renovation",
    location: "Delhi, Saket",
    date: "2023-05-13",
    budget: "₹1,20,000",
    status: "In Progress",
    assignedTo: "Ankit Singh",
    contact: "+91 96543 21098",
    details: "Modular kitchen with breakfast counter. Premium finish required.",
    priority: "High",
    requestDate: "2023-05-13",
  },
  {
    id: 104,
    client: "Neha Gupta",
    service: "Bathroom Remodeling",
    location: "Chennai, T. Nagar",
    date: "2023-05-12",
    budget: "₹75,000",
    status: "Completed",
    assignedTo: "Vikram Mehta",
    contact: "+91 95432 10987",
    details: "Complete bathroom renovation with modern fixtures.",
    priority: "Medium",
    requestDate: "2023-05-10",
  },
  {
    id: 105,
    client: "Sanjay Kumar",
    service: "False Ceiling",
    location: "Hyderabad, Banjara Hills",
    date: "2023-05-11",
    budget: "₹35,000",
    status: "New",
    assignedTo: "Unassigned",
    contact: "+91 94321 09876",
    details: "False ceiling for living room with LED lighting integration.",
    priority: "Low",
    requestDate: "2023-05-11",
  },
]

export function RequestTable() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Assigned":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "In Progress":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Service Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {requests.map((request) => (
            <div
              key={request.id}
              className="flex flex-col lg:flex-row lg:items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors space-y-4 lg:space-y-0"
            >
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-card-foreground">#{request.id}</h3>
                      <Badge className={getPriorityColor(request.priority)} variant="outline">
                        {request.priority}
                      </Badge>
                      <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
                    </div>
                    <p className="text-lg font-medium text-primary">{request.service}</p>
                    <p className="text-sm text-muted-foreground">{request.details}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {request.client
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-card-foreground">{request.client}</p>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        <span className="text-xs">{request.contact}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    <span>{request.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <span>{request.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">{request.budget}</span>
                  </div>
                </div>

                {request.assignedTo !== "Unassigned" && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Assigned to:</span>
                    <span className="font-medium text-primary">{request.assignedTo}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 lg:flex-col lg:items-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Assign Team
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Phone className="h-4 w-4 mr-2" />
                      Contact Client
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Visit
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {requests.length} requests</span>
            <div className="flex items-center gap-4">
              <span>New: {requests.filter((r) => r.status === "New").length}</span>
              <span>In Progress: {requests.filter((r) => r.status === "In Progress").length}</span>
              <span>Completed: {requests.filter((r) => r.status === "Completed").length}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
