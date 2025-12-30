import { z } from "zod"

export const createProductSchema = z.object({
  sku: z.string().min(1, "SKU is required"),
  name: z.string().min(1, "Product name is required"),
  category: z.string().min(1, "Category is required"),
  costPrice: z.number().min(0, "Cost price must be positive"),
  retailPrice: z.number().min(0, "Retail price must be positive"),
  reorderPoint: z.number().int().min(0),
  leadTimeDays: z.number().int().min(0),
})

export const createPOSchema = z.object({
  supplierId: z.string().min(1, "Supplier is required"),
  warehouseId: z.string().min(1, "Warehouse is required"),
  expectedDeliveryDate: z.string(),
  lines: z.array(
    z.object({
      productVariantId: z.string(),
      quantity: z.number().int().min(1),
      unitPrice: z.number().min(0),
    }),
  ),
})

export const createTransferSchema = z.object({
  fromWarehouseId: z.string().min(1),
  toWarehouseId: z.string().min(1),
  reason: z.string().optional(),
  lines: z.array(
    z.object({
      productVariantId: z.string(),
      quantityRequested: z.number().int().min(1),
    }),
  ),
})

export type CreateProductInput = z.infer<typeof createProductSchema>
export type CreatePOInput = z.infer<typeof createPOSchema>
export type CreateTransferInput = z.infer<typeof createTransferSchema>
