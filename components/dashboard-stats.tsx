import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, DollarSign, Users, CheckCircle } from "lucide-react"

const stats = [
  {
    title: "Total Service Requests",
    value: "248",
    icon: BarChart3,
    trend: "+12%",
    description: "From last month",
    color: "text-primary",
  },
  {
    title: "Revenue",
    value: "$24,800",
    icon: DollarSign,
    trend: "+8%",
    description: "Current month revenue",
    color: "text-green-600",
  },
  {
    title: "Active Team Members",
    value: "24",
    icon: Users,
    trend: "+5%",
    description: "Currently working",
    color: "text-blue-600",
  },
  {
    title: "Completion Rate",
    value: "92%",
    icon: CheckCircle,
    trend: "+3%",
    description: "Services completed",
    color: "text-orange-600",
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="text-green-600 font-medium">{stat.trend}</span>
              <span>{stat.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
