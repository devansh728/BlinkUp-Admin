import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Edit, Camera, Mail, Phone, Calendar, Shield } from "lucide-react"

const profileData = {
  name: "Admin User",
  email: "admin@blinkup.com",
  phone: "+91 98765 43210",
  role: "Super Administrator",
  joinDate: "2023-01-15",
  lastLogin: "2023-05-15 14:30",
  permissions: ["Full Access", "User Management", "System Settings"],
}

export function ProfileCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Profile Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">AU</AvatarFallback>
            </Avatar>
            <Button size="sm" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0">
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-xl font-semibold text-card-foreground">{profileData.name}</h3>
            <Badge className="bg-primary text-primary-foreground">{profileData.role}</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-card-foreground">{profileData.email}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-card-foreground">{profileData.phone}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-card-foreground">Joined {profileData.joinDate}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <span className="text-card-foreground">Last login: {profileData.lastLogin}</span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-card-foreground">Permissions:</p>
          <div className="flex flex-wrap gap-2">
            {profileData.permissions.map((permission) => (
              <Badge key={permission} variant="secondary" className="text-xs">
                {permission}
              </Badge>
            ))}
          </div>
        </div>

        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </CardContent>
    </Card>
  )
}
