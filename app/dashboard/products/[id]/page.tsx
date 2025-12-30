"use client"

import { useState } from "react"
import { ArrowLeft, Edit2, Download, Package } from "lucide-react"
import Link from "next/link"

const DEMO_PRODUCT = {
  id: "prod-1",
  sku: "SKU001",
  name: "Widget A",
  description: "Premium widget for professional use",
  category: "Hardware",
  costPrice: 25.0,
  retailPrice: 49.99,
  barcode: "1234567890123",
  reorderPoint: 10,
  leadTimeDays: 7,
  createdAt: "2024-01-15",
  variants: [
    {
      id: "var-1",
      sku: "SKU001-S-RED",
      name: "Small Red",
      attributes: { size: "S", color: "Red" },
      costPrice: 25.0,
      retailPrice: 49.99,
      barcode: "1234567890124",
    },
    {
      id: "var-2",
      sku: "SKU001-S-BLUE",
      name: "Small Blue",
      attributes: { size: "S", color: "Blue" },
      costPrice: 25.0,
      retailPrice: 49.99,
      barcode: "1234567890125",
    },
    {
      id: "var-3",
      sku: "SKU001-M-RED",
      name: "Medium Red",
      attributes: { size: "M", color: "Red" },
      costPrice: 28.0,
      retailPrice: 54.99,
      barcode: "1234567890126",
    },
    {
      id: "var-4",
      sku: "SKU001-M-BLUE",
      name: "Medium Blue",
      attributes: { size: "M", color: "Blue" },
      costPrice: 28.0,
      retailPrice: 54.99,
      barcode: "1234567890127",
    },
    {
      id: "var-5",
      sku: "SKU001-L-RED",
      name: "Large Red",
      attributes: { size: "L", color: "Red" },
      costPrice: 30.0,
      retailPrice: 59.99,
      barcode: "1234567890128",
    },
    {
      id: "var-6",
      sku: "SKU001-L-BLUE",
      name: "Large Blue",
      attributes: { size: "L", color: "Blue" },
      costPrice: 30.0,
      retailPrice: 59.99,
      barcode: "1234567890129",
    },
  ],
}

export default function ProductDetailsPage() {
  const [showBarcodeModal, setShowBarcodeModal] = useState(false)
  const [selectedVariant, setSelectedVariant] = useState<(typeof DEMO_PRODUCT.variants)[0] | null>(null)

  // Get unique sizes and colors
  const sizes = [...new Set(DEMO_PRODUCT.variants.map((v) => v.attributes.size))]
  const colors = [...new Set(DEMO_PRODUCT.variants.map((v) => v.attributes.color))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/products" className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{DEMO_PRODUCT.name}</h1>
            <p className="text-muted-foreground mt-2">{DEMO_PRODUCT.sku}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2">
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Product Information</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p className="font-medium">{DEMO_PRODUCT.description}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Category</p>
                <p className="font-medium">{DEMO_PRODUCT.category}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Cost Price</p>
                <p className="font-medium">${DEMO_PRODUCT.costPrice.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Retail Price</p>
                <p className="font-medium">${DEMO_PRODUCT.retailPrice.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Barcode</p>
                <p className="font-mono text-sm">{DEMO_PRODUCT.barcode}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Lead Time</p>
                <p className="font-medium">{DEMO_PRODUCT.leadTimeDays} days</p>
              </div>
            </div>
          </div>

          {/* Variant Matrix */}
          <div className="card-base p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Variant Matrix</h2>
              <span className="text-sm text-muted-foreground">{DEMO_PRODUCT.variants.length} variants</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted">
                    <th className="px-4 py-3 text-left text-sm font-semibold">Size</th>
                    {colors.map((color) => (
                      <th key={color} className="px-4 py-3 text-left text-sm font-semibold text-center">
                        {color}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((size) => (
                    <tr key={size} className="border-b border-border hover:bg-muted transition-colors">
                      <td className="px-4 py-3 font-medium">{size}</td>
                      {colors.map((color) => {
                        const variant = DEMO_PRODUCT.variants.find(
                          (v) => v.attributes.size === size && v.attributes.color === color,
                        )
                        return (
                          <td key={`${size}-${color}`} className="px-4 py-3 text-center">
                            {variant ? (
                              <button
                                onClick={() => {
                                  setSelectedVariant(variant)
                                  setShowBarcodeModal(true)
                                }}
                                className="px-3 py-1.5 bg-secondary/10 text-secondary rounded text-xs font-medium hover:bg-secondary/20 transition-colors"
                              >
                                {variant.sku}
                              </button>
                            ) : (
                              <span className="text-muted-foreground text-xs">-</span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2">
                <Package className="w-4 h-4" />
                View Stock
              </button>
              <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                Reorder
              </button>
              <button className="w-full px-4 py-2 border border-destructive rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
                Delete Product
              </button>
            </div>
          </div>

          {/* Pricing Info */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Pricing</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Margin</p>
                <p className="text-2xl font-bold text-success">
                  {(((DEMO_PRODUCT.retailPrice - DEMO_PRODUCT.costPrice) / DEMO_PRODUCT.retailPrice) * 100).toFixed(1)}%
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-muted rounded">
                  <p className="text-muted-foreground">Cost</p>
                  <p className="font-medium">${DEMO_PRODUCT.costPrice}</p>
                </div>
                <div className="p-2 bg-muted rounded">
                  <p className="text-muted-foreground">Retail</p>
                  <p className="font-medium">${DEMO_PRODUCT.retailPrice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barcode Modal */}
      {showBarcodeModal && selectedVariant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card-base p-8 max-w-md w-full">
            <h2 className="text-lg font-semibold mb-4">{selectedVariant.name}</h2>

            {/* Barcode SVG */}
            <div className="bg-white p-4 rounded-lg mb-4 flex items-center justify-center">
              <svg viewBox="0 0 200 100" className="w-full h-auto">
                <text x="100" y="90" textAnchor="middle" fontSize="12" fontFamily="monospace">
                  {selectedVariant.barcode}
                </text>
                {selectedVariant.barcode.split("").map((char, i) => {
                  const height = Number.parseInt(char, 10) * 5
                  return <rect key={i} x={10 + i * 2.5} y={30 - height / 2} width="2" height={height} fill="black" />
                })}
              </svg>
            </div>

            <div className="space-y-2 mb-4">
              <div>
                <p className="text-sm text-muted-foreground">SKU</p>
                <p className="font-mono font-semibold">{selectedVariant.sku}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Barcode</p>
                <p className="font-mono font-semibold">{selectedVariant.barcode}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                Print
              </button>
              <button onClick={() => setShowBarcodeModal(false)} className="flex-1 btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
