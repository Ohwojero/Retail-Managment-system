"use client"

import { AlertTriangle, TrendingDown, Clock } from "lucide-react"

interface LowStockAlert {
  id: string
  product: string
  sku: string
  current: number
  reorderPoint: number
  warehouse: string
  urgency: "critical" | "high" | "medium"
}

interface LowStockAlertsProps {
  alerts?: LowStockAlert[]
}

export function LowStockAlerts({ alerts }: LowStockAlertsProps) {
  const defaultAlerts: LowStockAlert[] = [
    {
      id: "1",
      product: "Widget B",
      sku: "SKU002",
      current: 5,
      reorderPoint: 20,
      warehouse: "Main Store",
      urgency: "critical",
    },
    {
      id: "2",
      product: "Gadget Pro",
      sku: "SKU003",
      current: 0,
      reorderPoint: 30,
      warehouse: "Branch 1",
      urgency: "critical",
    },
    {
      id: "3",
      product: "Accessory X",
      sku: "SKU004",
      current: 28,
      reorderPoint: 100,
      warehouse: "Warehouse",
      urgency: "high",
    },
  ]

  const displayAlerts = alerts || defaultAlerts

  const urgencyColors: Record<string, string> = {
    critical: "bg-destructive/10 border-destructive/20",
    high: "bg-warning/10 border-warning/20",
    medium: "bg-secondary/10 border-secondary/20",
  }

  const urgencyBadgeColors: Record<string, string> = {
    critical: "bg-destructive text-white",
    high: "bg-warning text-black",
    medium: "bg-secondary text-white",
  }

  return (
    <div className="space-y-3">
      {displayAlerts.map((alert) => (
        <div key={alert.id} className={`p-4 rounded-lg border ${urgencyColors[alert.urgency]}`}>
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="font-medium">{alert.product}</p>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${urgencyBadgeColors[alert.urgency]}`}>
                  {alert.urgency.charAt(0).toUpperCase() + alert.urgency.slice(1)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {alert.warehouse} • {alert.sku}
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <TrendingDown className="w-4 h-4" />
                  <span>{alert.current} in stock</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Reorder: {alert.reorderPoint}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
