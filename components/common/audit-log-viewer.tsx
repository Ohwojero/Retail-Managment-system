"use client"

import { Edit2, Trash2, Plus } from "lucide-react"

interface AuditLog {
  id: string
  timestamp: string
  user: string
  action: "create" | "update" | "delete"
  entity: string
  entityId: string
  changes?: Record<string, any>
}

interface AuditLogViewerProps {
  logs?: AuditLog[]
}

const actionIcons: Record<string, typeof Plus> = {
  create: Plus,
  update: Edit2,
  delete: Trash2,
}

const actionColors: Record<string, string> = {
  create: "bg-success/10 text-success",
  update: "bg-secondary/10 text-secondary",
  delete: "bg-destructive/10 text-destructive",
}

export function AuditLogViewer({ logs }: AuditLogViewerProps) {
  const defaultLogs: AuditLog[] = [
    {
      id: "1",
      timestamp: "2024-01-15 14:30",
      user: "John Doe",
      action: "create",
      entity: "Product",
      entityId: "prod-123",
      changes: { name: "Widget A", sku: "SKU001" },
    },
    {
      id: "2",
      timestamp: "2024-01-15 13:45",
      user: "Jane Smith",
      action: "update",
      entity: "Stock Level",
      entityId: "stock-456",
      changes: { onHand: 450, reserved: 30 },
    },
    {
      id: "3",
      timestamp: "2024-01-15 12:20",
      user: "Mike Johnson",
      action: "delete",
      entity: "Product",
      entityId: "prod-789",
    },
  ]

  const displayLogs = logs || defaultLogs

  return (
    <div className="space-y-3">
      {displayLogs.map((log) => {
        const Icon = actionIcons[log.action]
        return (
          <div key={log.id} className={`p-4 rounded-lg border ${actionColors[log.action]} border-current/20`}>
            <div className="flex items-start gap-3">
              <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-medium">{log.entity}</p>
                  <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  {log.user} • {log.action.charAt(0).toUpperCase() + log.action.slice(1)}
                </p>
                {log.changes && (
                  <div className="text-xs font-mono text-muted-foreground">
                    {Object.entries(log.changes)
                      .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
                      .join(", ")}
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
