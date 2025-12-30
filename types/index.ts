export type UserRole = "admin" | "manager" | "staff" | "viewer"

export interface User {
  id: string
  email: string
  fullName: string
  role: UserRole
  warehouseId?: string
  isActive: boolean
  createdAt: Date
}

export interface Product {
  id: string
  sku: string
  name: string
  description?: string
  category: string
  supplier_id?: string
  costPrice: number
  retailPrice: number
  barcode?: string
  reorderPoint: number
  leadTimeDays: number
  isActive: boolean
  createdAt: Date
}

export interface ProductVariant {
  id: string
  productId: string
  sku: string
  name: string
  attributes?: Record<string, string> // size, color, etc.
  barcode?: string
  costPrice: number
  retailPrice: number
}

export interface Warehouse {
  id: string
  name: string
  code: string
  address?: string
  city?: string
  country?: string
  type: "store" | "warehouse" | "distribution_center"
  isPrimary: boolean
  createdAt: Date
}

export interface StockLevel {
  id: string
  productVariantId: string
  warehouseId: string
  onHand: number
  reserved: number
  available: number
  reorderPoint: number
  lastCounted?: Date
}

export interface PurchaseOrder {
  id: string
  poNumber: string
  supplierId: string
  warehouseId: string
  status: "draft" | "sent" | "confirmed" | "shipped" | "received"
  expectedDeliveryDate?: Date
  totalAmount: number
  createdAt: Date
}

export interface StockTransfer {
  id: string
  transferNumber: string
  fromWarehouseId: string
  toWarehouseId: string
  status: "pending" | "in_transit" | "received"
  reason?: string
  createdAt: Date
}

export interface Alert {
  id: string
  type: "low_stock" | "expiring" | "overstock"
  productVariantId: string
  warehouseId: string
  message: string
  isRead: boolean
  createdAt: Date
}
