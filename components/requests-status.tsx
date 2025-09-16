import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const statusData = [
  { status: "New", count: 24, color: "bg-orange-500" },
  { status: "Assigned", count: 18, color: "bg-blue-500" },
  { status: "In Progress", count: 32, color: "bg-primary" },
  { status: "Completed", count: 174, color: "bg-green-500" },
]

export function RequestsStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Requests Status Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {statusData.map((item) => (
          <div key={item.status} className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              <span className="font-medium text-card-foreground">{item.status}</span>
            </div>
            <Badge variant="secondary" className="bg-background text-foreground">
              {item.count}
            </Badge>
          </div>
        ))}

        <div className="pt-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Total Active Requests: <span className="font-semibold text-foreground">74</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Completion Rate: <span className="font-semibold text-green-600">92%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
