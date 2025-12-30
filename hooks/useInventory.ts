"use client"

import { useState, useCallback } from "react"

interface InventoryItem {
  id: string
  productVariantId: string
  warehouseId: string
  onHand: number
  reserved: number
  available: number
}

export function useInventory(warehouseId?: string) {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchInventory = useCallback(async () => {
    setLoading(true)
    try {
      const url = warehouseId ? `/api/inventory/${warehouseId}` : "/api/inventory"
      const res = await fetch(url)
      if (!res.ok) throw new Error("Failed to fetch inventory")
      const data = await res.json()
      setItems(data.items || [])
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }, [warehouseId])

  const updateStock = useCallback(
    async (itemId: string, quantity: number) => {
      try {
        const res = await fetch(`/api/inventory/${itemId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ onHand: quantity }),
        })
        if (!res.ok) throw new Error("Failed to update stock")
        await fetchInventory()
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      }
    },
    [fetchInventory],
  )

  const getLowStockItems = useCallback(() => {
    return items.filter((item) => item.available < 20)
  }, [items])

  return {
    items,
    loading,
    error,
    fetchInventory,
    updateStock,
    getLowStockItems,
  }
}
