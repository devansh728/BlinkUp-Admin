import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  {
    id: 1,
    action: "New painting request",
    user: "John Doe",
    time: "2 hours ago",
    icon: "🎨",
  },
  {
    id: 2,
    action: "Kitchen renovation completed",
    user: "Robert Johnson",
    time: "5 hours ago",
    icon: "✅",
  },
  {
    id: 3,
    action: "New team member added",
    user: "Admin",
    time: "1 day ago",
    icon: "👥",
  },
  {
    id: 4,
    action: "Service price updated",
    user: "Admin",
    time: "2 days ago",
    icon: "💰",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4 p-3 bg-muted rounded-lg">
              <div className="text-2xl">{activity.icon}</div>
              <div className="flex-1">
                <p className="font-medium text-card-foreground">{activity.action}</p>
                <p className="text-sm text-muted-foreground">by {activity.user}</p>
              </div>
              <div className="text-sm text-muted-foreground">{activity.time}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
