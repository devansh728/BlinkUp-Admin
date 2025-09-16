"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Edit, Eye, Upload, MapPin, DollarSign, Star, Users } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const services = [
  {
    id: 1,
    name: "Home Painting",
    description: "Professional interior and exterior painting services with premium quality paints",
    cities: ["Mumbai", "Delhi", "Bangalore"],
    priceRange: "₹15,000 - ₹85,000",
    images: ["/home-painting-interior.jpg"],
    status: "Active",
    features: ["Free Color Consultation", "Premium Paints", "5-Year Warranty"],
    rating: "4.8",
    completedJobs: 245,
    teamMembers: 12,
  },
  {
    id: 2,
    name: "Deep Cleaning",
    description: "Comprehensive cleaning services for homes and offices with eco-friendly products",
    cities: ["Mumbai", "Chennai", "Hyderabad"],
    priceRange: "₹3,000 - ₹25,000",
    images: ["/deep-cleaning-service.png"],
    status: "Active",
    features: ["Eco-Friendly Products", "Sanitization", "Post-Clean Inspection"],
    rating: "4.6",
    completedJobs: 189,
    teamMembers: 8,
  },
  {
    id: 3,
    name: "Kitchen Renovation",
    description: "Complete kitchen remodeling and modular kitchen installation with custom designs",
    cities: ["Delhi", "Bangalore", "Mumbai"],
    priceRange: "₹55,000 - ₹2,50,000",
    images: ["/modern-kitchen-renovation.png"],
    status: "Active",
    features: ["Custom Designs", "Quality Materials", "On-Time Completion"],
    rating: "4.9",
    completedJobs: 78,
    teamMembers: 6,
  },
  {
    id: 4,
    name: "Bathroom Remodeling",
    description: "Modern bathroom renovation with premium fixtures and waterproofing",
    cities: ["Mumbai", "Delhi", "Chennai"],
    priceRange: "₹35,000 - ₹1,50,000",
    images: ["/bathroom-remodeling-modern.jpg"],
    status: "Active",
    features: ["Waterproofing", "Premium Fixtures", "Modern Design"],
    rating: "4.7",
    completedJobs: 156,
    teamMembers: 5,
  },
  {
    id: 5,
    name: "False Ceiling",
    description: "Stylish false ceiling installation with LED lighting and modern designs",
    cities: ["Bangalore", "Hyderabad", "Mumbai"],
    priceRange: "₹120 - ₹350 per sq ft",
    images: ["/false-ceiling-led-lighting.jpg"],
    status: "Active",
    features: ["LED Integration", "Modern Designs", "Quick Installation"],
    rating: "4.5",
    completedJobs: 134,
    teamMembers: 4,
  },
  {
    id: 6,
    name: "Electrical Services",
    description: "Complete electrical work including wiring, fixture installation, and repairs",
    cities: ["All Cities"],
    priceRange: "₹500 - ₹15,000",
    images: ["/electrical-wiring-installation.png"],
    status: "Limited",
    features: ["Licensed Electricians", "Safety Certified", "Emergency Service"],
    rating: "4.4",
    completedJobs: 298,
    teamMembers: 15,
  },
]

export function ServiceGrid() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200"
      case "Limited":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Inactive":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <div className="relative">
            <img
              src={service.images[0] || "/placeholder.svg"}
              alt={service.name}
              className="w-full h-48 object-cover"
            />
            <Badge className={`absolute top-3 right-3 ${getStatusColor(service.status)}`}>{service.status}</Badge>
          </div>

          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg text-card-foreground">{service.name}</CardTitle>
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
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Service
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Media
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{service.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{service.completedJobs} jobs</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="line-clamp-1">{service.cities.join(", ")}</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">{service.priceRange}</span>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Key Features:</p>
              <div className="flex flex-wrap gap-1">
                {service.features.slice(0, 2).map((feature) => (
                  <Badge key={feature} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
                {service.features.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{service.features.length - 2} more
                  </Badge>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-border">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{service.teamMembers} team members</span>
                <span>{service.completedJobs} completed</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
