"use client"
import { ArrowUpRight, AlertTriangle, TrendingUp, Package } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const statsData = [
  { label: "Total SKUs", value: "1,250", change: "+12.5%", icon: Package, gradient: "card-gradient-blue" },
  { label: "Low Stock", value: "45", change: "-8.2%", icon: AlertTriangle, gradient: "card-gradient-rose" },
  { label: "Pending Orders", value: "8", change: "+2", icon: TrendingUp, gradient: "card-gradient-purple" },
  { label: "Stock Value", value: "$485K", change: "+23.1%", icon: TrendingUp, gradient: "card-gradient-emerald" },
]

const chartData = [
  { name: "Mon", store1: 4000, store2: 2400, warehouse: 2200 },
  { name: "Tue", store1: 3000, store2: 1398, warehouse: 2210 },
  { name: "Wed", store1: 2000, store2: 9800, warehouse: 2290 },
  { name: "Thu", store1: 2780, store2: 3908, warehouse: 2000 },
  { name: "Fri", store1: 1890, store2: 4800, warehouse: 2181 },
  { name: "Sat", store1: 2390, store2: 3800, warehouse: 2500 },
  { name: "Sun", store1: 3490, store2: 4300, warehouse: 2100 },
]

const activities = [
  {
    id: 1,
    action: "Stock transfer completed",
    product: "Widget A",
    location: "Main Store → Branch 1",
    time: "2 hours ago",
  },
  { id: 2, action: "Purchase order received", supplier: "Supplier ABC", items: "50 units", time: "5 hours ago" },
  { id: 3, action: "Cycle count started", warehouse: "Main Warehouse", time: "1 day ago" },
  { id: 4, action: "Low stock alert", product: "Gadget Pro", level: "12 units", time: "1 day ago" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2 text-lg">Welcome back! Here's your inventory overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className={`${stat.gradient} p-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium opacity-90">{stat.label}</p>
                  <p className="text-3xl font-bold mt-3 mb-2">{stat.value}</p>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <Icon className="w-8 h-8 opacity-80" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-base p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-6">Stock Levels by Location</h2>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="store1" stroke="#06B6D4" name="Main Store" strokeWidth={2} />
                <Line type="monotone" dataKey="store2" stroke="#10B981" name="Branch 1" strokeWidth={2} />
                <Line type="monotone" dataKey="warehouse" stroke="#F59E0B" name="Warehouse" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6 rounded-xl h-fit">
          <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {activities.map((activity) => (
              <div key={activity.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                <p className="text-sm font-medium text-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground mt-1.5 font-medium">
                  {activity.product || activity.supplier || activity.warehouse}
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="card-base p-6 rounded-xl">
        <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Alerts & Notifications
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-warning/5 rounded-lg border border-warning/20 hover:bg-warning/10 transition-colors">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Low Stock: Widget B</p>
              <p className="text-xs text-muted-foreground mt-1">Only 12 units remaining in Main Store</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 bg-destructive/5 rounded-lg border border-destructive/20 hover:bg-destructive/10 transition-colors">
            <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Out of Stock: Gadget Pro</p>
              <p className="text-xs text-muted-foreground mt-1">Reorder in progress from Supplier ABC</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
