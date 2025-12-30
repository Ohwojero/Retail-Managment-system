"use client"

import { useState } from "react"
import { ArrowLeft, Plus, X } from "lucide-react"
import Link from "next/link"

interface Variant {
  id: string
  name: string
  attributes: Record<string, string>
  sku: string
  costPrice: number
  retailPrice: number
}

export default function NewProductPage() {
  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    description: "",
    category: "",
    costPrice: 0,
    retailPrice: 0,
    reorderPoint: 10,
    leadTimeDays: 7,
  })

  const [variants, setVariants] = useState<Variant[]>([])
  const [newVariant, setNewVariant] = useState<Partial<Variant>>({
    attributes: {},
  })

  const handleAddVariant = () => {
    if (newVariant.sku && newVariant.name) {
      setVariants([
        ...variants,
        {
          id: Math.random().toString(),
          ...newVariant,
          attributes: newVariant.attributes || {},
        } as Variant,
      ])
      setNewVariant({ attributes: {} })
    }
  }

  const handleRemoveVariant = (id: string) => {
    setVariants(variants.filter((v) => v.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/products" className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Create New Product</h1>
          <p className="text-muted-foreground mt-2">Add a product with variants to your catalog</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">SKU *</label>
                  <input
                    type="text"
                    placeholder="SKU001"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  >
                    <option>Select category</option>
                    <option>Hardware</option>
                    <option>Electronics</option>
                    <option>Accessories</option>
                    <option>Clothing</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Product Name *</label>
                <input
                  type="text"
                  placeholder="Widget A"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  placeholder="Product description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none h-24"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Cost Price *</label>
                  <div className="flex items-center">
                    <span className="px-3 py-2 bg-muted border border-border border-r-0 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={formData.costPrice}
                      onChange={(e) => setFormData({ ...formData, costPrice: Number.parseFloat(e.target.value) })}
                      className="flex-1 px-4 py-2 bg-input border border-border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Retail Price *</label>
                  <div className="flex items-center">
                    <span className="px-3 py-2 bg-muted border border-border border-r-0 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={formData.retailPrice}
                      onChange={(e) => setFormData({ ...formData, retailPrice: Number.parseFloat(e.target.value) })}
                      className="flex-1 px-4 py-2 bg-input border border-border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Lead Time (days)</label>
                  <input
                    type="number"
                    value={formData.leadTimeDays}
                    onChange={(e) => setFormData({ ...formData, leadTimeDays: Number.parseInt(e.target.value) })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Variants */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Add Variants</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Variant SKU</label>
                  <input
                    type="text"
                    placeholder="SKU001-S-RED"
                    value={newVariant.sku || ""}
                    onChange={(e) => setNewVariant({ ...newVariant, sku: e.target.value })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Variant Name</label>
                  <input
                    type="text"
                    placeholder="Small Red"
                    value={newVariant.name || ""}
                    onChange={(e) => setNewVariant({ ...newVariant, name: e.target.value })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Cost Price</label>
                  <div className="flex items-center">
                    <span className="px-3 py-2 bg-muted border border-border border-r-0 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={newVariant.costPrice || 0}
                      onChange={(e) => setNewVariant({ ...newVariant, costPrice: Number.parseFloat(e.target.value) })}
                      className="flex-1 px-4 py-2 bg-input border border-border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Retail Price</label>
                  <div className="flex items-center">
                    <span className="px-3 py-2 bg-muted border border-border border-r-0 rounded-l-lg">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={newVariant.retailPrice || 0}
                      onChange={(e) => setNewVariant({ ...newVariant, retailPrice: Number.parseFloat(e.target.value) })}
                      className="flex-1 px-4 py-2 bg-input border border-border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddVariant}
                className="w-full px-4 py-2 border-2 border-dashed border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Variant
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Variants Summary */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Variants ({variants.length})</h2>
            {variants.length === 0 ? (
              <p className="text-sm text-muted-foreground">No variants added yet</p>
            ) : (
              <div className="space-y-2">
                {variants.map((variant) => (
                  <div key={variant.id} className="flex items-start justify-between gap-2 p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{variant.name}</p>
                      <p className="text-xs text-muted-foreground">{variant.sku}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveVariant(variant.id)}
                      className="p-1 hover:bg-destructive/10 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="card-base p-6 space-y-3">
            <button className="w-full btn-primary">Create Product</button>
            <Link
              href="/dashboard/products"
              className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors text-center"
            >
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
