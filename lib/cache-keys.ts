// Redis cache key constants

export const CACHE_KEYS = {
  // Products
  PRODUCT: (id: string) => `product:${id}`,
  PRODUCTS_LIST: (page: number, limit: number) => `products:list:${page}:${limit}`,
  PRODUCT_VARIANTS: (id: string) => `product:variants:${id}`,

  // Stock
  STOCK_LEVEL: (variantId: string, warehouseId: string) => `stock:${variantId}:${warehouseId}`,
  WAREHOUSE_STOCK: (warehouseId: string, page: number) => `warehouse:stock:${warehouseId}:${page}`,
  LOW_STOCK_ALERTS: (warehouseId: string) => `alerts:low_stock:${warehouseId}`,

  // Warehouses
  WAREHOUSES: () => `warehouses:all`,
  WAREHOUSE: (id: string) => `warehouse:${id}`,

  // Purchase Orders
  PO: (id: string) => `po:${id}`,
  POS_PENDING: () => `pos:pending`,

  // Permissions
  USER_PERMISSIONS: (userId: string) => `user:permissions:${userId}`,
}

export const CACHE_TTL = {
  PRODUCTS: 3600, // 1 hour
  STOCK: 300, // 5 minutes
  WAREHOUSES: 86400, // 1 day
  ALERTS: 900, // 15 minutes
  PERMISSIONS: 1800, // 30 minutes
}
