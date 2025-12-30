export const PRODUCT_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  DISCONTINUED: "discontinued",
} as const

export const PO_STATUS = {
  DRAFT: "draft",
  SENT: "sent",
  CONFIRMED: "confirmed",
  SHIPPED: "shipped",
  RECEIVED: "received",
  CANCELLED: "cancelled",
} as const

export const TRANSFER_STATUS = {
  PENDING: "pending",
  IN_TRANSIT: "in_transit",
  RECEIVED: "received",
  CANCELLED: "cancelled",
} as const

export const STOCK_STATUS = {
  HEALTHY: "healthy",
  LOW: "low",
  CRITICAL: "critical",
  OUT: "out",
} as const

export const CYCLE_COUNT_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  RECONCILED: "reconciled",
} as const
