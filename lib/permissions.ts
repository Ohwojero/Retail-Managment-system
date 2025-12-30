import type { UserRole } from "@/types"

export const PERMISSIONS = {
  admin: {
    dashboard: ["view", "export"],
    products: ["view", "create", "edit", "delete"],
    inventory: ["view", "edit", "transfer", "cycle_count"],
    orders: ["view", "create", "edit", "delete", "approve"],
    warehouses: ["view", "create", "edit", "delete"],
    users: ["view", "create", "edit", "delete"],
    reports: ["view", "generate", "schedule"],
    settings: ["view", "edit"],
  },
  manager: {
    dashboard: ["view"],
    products: ["view", "create", "edit"],
    inventory: ["view", "edit", "transfer"],
    orders: ["view", "create", "edit"],
    warehouses: ["view"],
    users: ["view"],
    reports: ["view", "generate"],
    settings: [],
  },
  staff: {
    dashboard: ["view"],
    products: ["view"],
    inventory: ["view"],
    orders: ["view"],
    warehouses: ["view"],
    users: [],
    reports: [],
    settings: [],
  },
  viewer: {
    dashboard: ["view"],
    products: ["view"],
    inventory: ["view"],
    orders: [],
    warehouses: ["view"],
    users: [],
    reports: [],
    settings: [],
  },
} as const

export function hasPermission(role: UserRole, feature: keyof typeof PERMISSIONS.admin, action: string) {
  const perms = PERMISSIONS[role]
  return perms[feature]?.includes(action as never) ?? false
}
