import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, Settings, UserCheck } from "lucide-react"

const systemData = {
  totalUsers: 1243,
  activeRequests: 56,
  teamMembers: 24,
  servicesOffered: 12,
}

export function SystemStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">System Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-medium text-card-foreground">Total Users</span>
          </div>
          <span className="text-lg font-bold text-card-foreground">{systemData.totalUsers}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <FileText className="h-4 w-4 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-card-foreground">Active Requests</span>
          </div>
          <span className="text-lg font-bold text-card-foreground">{systemData.activeRequests}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <UserCheck className="h-4 w-4 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-card-foreground">Team Members</span>
          </div>
          <span className="text-lg font-bold text-card-foreground">{systemData.teamMembers}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Settings className="h-4 w-4 text-green-600" />
            </div>
            <span className="text-sm font-medium text-card-foreground">Services Offered</span>
          </div>
          <span className="text-lg font-bold text-card-foreground">{systemData.servicesOffered}</span>
        </div>
      </CardContent>
    </Card>
  )
}
