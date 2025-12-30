"use client"

import { useState, useCallback } from "react"

interface Product {
  id: string
  sku: string
  name: string
  category: string
  retailPrice: number
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(async (page = 1, limit = 10) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/products?page=${page}&limit=${limit}`)
      if (!res.ok) throw new Error("Failed to fetch products")
      const data = await res.json()
      setProducts(data.products || [])
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }, [])

  const createProduct = useCallback(
    async (productData: Omit<Product, "id">) => {
      try {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productData),
        })
        if (!res.ok) throw new Error("Failed to create product")
        await fetchProducts()
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      }
    },
    [fetchProducts],
  )

  const deleteProduct = useCallback(
    async (productId: string) => {
      try {
        const res = await fetch(`/api/products/${productId}`, {
          method: "DELETE",
        })
        if (!res.ok) throw new Error("Failed to delete product")
        await fetchProducts()
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      }
    },
    [fetchProducts],
  )

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    deleteProduct,
  }
}
