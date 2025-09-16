"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MoreHorizontal, Eye, Reply, CheckCircle, Clock, AlertTriangle, ThumbsUp, HelpCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const feedbacks = [
  {
    id: 201,
    client: "Neha Gupta",
    type: "Compliment",
    subject: "Excellent painting work",
    date: "2023-05-15",
    status: "Resolved",
    priority: "Low",
    message:
      "The painting team did an excellent job. Very professional and neat work. Highly recommend BlinkUp services!",
    service: "Home Painting",
    rating: 5,
  },
  {
    id: 202,
    client: "Vikram Singh",
    type: "Complaint",
    subject: "Delay in completion",
    date: "2023-05-14",
    status: "In Progress",
    priority: "High",
    message: "Renovation work is taking longer than promised. Need update on timeline. This is causing inconvenience.",
    service: "Kitchen Renovation",
    rating: 2,
  },
  {
    id: 203,
    client: "Ananya Desai",
    type: "Question",
    subject: "Query about warranty",
    date: "2023-05-13",
    status: "New",
    priority: "Medium",
    message: "What does the 5-year warranty cover exactly? Need details about what's included and excluded.",
    service: "Home Painting",
    rating: null,
  },
  {
    id: 204,
    client: "Rohit Sharma",
    type: "Suggestion",
    subject: "Add more payment options",
    date: "2023-05-12",
    status: "Under Review",
    priority: "Low",
    message: "Please consider adding UPI and digital wallet payment options for better convenience.",
    service: "Deep Cleaning",
    rating: 4,
  },
  {
    id: 205,
    client: "Kavya Patel",
    type: "Compliment",
    subject: "Amazing kitchen transformation",
    date: "2023-05-11",
    status: "Resolved",
    priority: "Low",
    message: "Absolutely love the new kitchen! The team was professional and completed work on time. Thank you!",
    service: "Kitchen Renovation",
    rating: 5,
  },
]

export function FeedbackTable() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Under Review":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Resolved":
        return "bg-green-100 text-green-800 border-green-200"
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Compliment":
        return <ThumbsUp className="h-4 w-4 text-green-600" />
      case "Complaint":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "Question":
        return <HelpCircle className="h-4 w-4 text-blue-600" />
      case "Suggestion":
        return <Clock className="h-4 w-4 text-purple-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const renderStars = (rating: number | null) => {
    if (!rating) return null
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full ${i < rating ? "bg-yellow-400" : "bg-gray-200"}`} />
        ))}
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Client Feedback & Queries</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="flex flex-col lg:flex-row lg:items-start justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors space-y-4 lg:space-y-0"
            >
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-card-foreground">#{feedback.id}</h3>
                      <div className="flex items-center gap-1">
                        {getTypeIcon(feedback.type)}
                        <span className="text-sm font-medium text-card-foreground">{feedback.type}</span>
                      </div>
                      <Badge className={getPriorityColor(feedback.priority)} variant="outline">
                        {feedback.priority}
                      </Badge>
                      <Badge className={getStatusColor(feedback.status)}>{feedback.status}</Badge>
                    </div>
                    <p className="text-lg font-medium text-primary">{feedback.subject}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {feedback.client
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-medium text-card-foreground">{feedback.client}</p>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">{feedback.service}</span>
                      {feedback.rating && (
                        <>
                          <span className="text-sm text-muted-foreground">•</span>
                          {renderStars(feedback.rating)}
                        </>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground bg-background p-3 rounded border-l-4 border-primary/20">
                      "{feedback.message}"
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Received: {feedback.date}</span>
                  <span>Service: {feedback.service}</span>
                </div>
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
                      <Reply className="h-4 w-4 mr-2" />
                      Send Response
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Resolved
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {feedbacks.length} feedback entries</span>
            <div className="flex items-center gap-4">
              <span>New: {feedbacks.filter((f) => f.status === "New").length}</span>
              <span>In Progress: {feedbacks.filter((f) => f.status === "In Progress").length}</span>
              <span>Resolved: {feedbacks.filter((f) => f.status === "Resolved").length}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
