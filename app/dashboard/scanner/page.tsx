"use client"

import type React from "react"

import { useState } from "react"
import { Camera, Send, X } from "lucide-react"

interface ScannedItem {
  sku: string
  product: string
  quantity: number
  id: string
}

export default function ScannerPage() {
  const [scannedItems, setScannedItems] = useState<ScannedItem[]>([])
  const [currentScan, setCurrentScan] = useState("")
  const [scanMode, setScanMode] = useState<"receive" | "transfer" | "count">("receive")

  const handleScan = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && currentScan) {
      // Simulate barcode scanning
      const mockProducts: Record<string, { sku: string; product: string }> = {
        "1234567890123": { sku: "SKU001", product: "Widget A" },
        "1234567890124": { sku: "SKU001-S-RED", product: "Widget A - Small Red" },
        "1234567890125": { sku: "SKU001-S-BLUE", product: "Widget A - Small Blue" },
      }

      const product = mockProducts[currentScan]
      if (product) {
        const existingItem = scannedItems.find((item) => item.sku === product.sku)
        if (existingItem) {
          setScannedItems(
            scannedItems.map((item) => (item.sku === product.sku ? { ...item, quantity: item.quantity + 1 } : item)),
          )
        } else {
          setScannedItems([
            ...scannedItems,
            {
              id: Math.random().toString(),
              ...product,
              quantity: 1,
            },
          ])
        }
      }
      setCurrentScan("")
    }
  }

  const handleRemoveItem = (id: string) => {
    setScannedItems(scannedItems.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity > 0) {
      setScannedItems(scannedItems.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Mobile Scanner</h1>
        <p className="text-muted-foreground mt-2">Scan barcodes to manage stock movements</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scanner Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mode Selection */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Scan Mode</h2>
            <div className="grid grid-cols-3 gap-3">
              {(["receive", "transfer", "count"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    setScanMode(mode)
                    setScannedItems([])
                  }}
                  className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                    scanMode === mode ? "bg-secondary text-secondary-foreground" : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Scanner Input */}
          <div className="card-base p-6">
            <div className="flex items-center gap-4 mb-4">
              <Camera className="w-5 h-5 text-secondary" />
              <h2 className="text-lg font-semibold">Scanner Input</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Barcode / QR Code</label>
                <input
                  type="text"
                  value={currentScan}
                  onChange={(e) => setCurrentScan(e.target.value)}
                  onKeyDown={handleScan}
                  placeholder="Point camera at barcode or paste here..."
                  autoFocus
                  className="w-full px-4 py-3 bg-input border-2 border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 font-mono"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Demo barcodes: 1234567890123, 1234567890124, 1234567890125
                </p>
              </div>

              <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                <p className="text-sm">
                  <span className="font-semibold">{scannedItems.length}</span> items scanned
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scanned Items */}
        <div className="card-base p-6 h-fit sticky top-24">
          <h2 className="text-lg font-semibold mb-4">Scanned Items</h2>

          {scannedItems.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No items scanned yet</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {scannedItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 p-3 bg-muted rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.product}</p>
                    <p className="text-xs text-muted-foreground">{item.sku}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value))}
                      className="w-12 px-2 py-1 bg-background border border-border rounded text-center text-sm"
                    />
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-1 hover:bg-destructive/10 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {scannedItems.length > 0 && (
            <div className="mt-4 space-y-2 border-t border-border pt-4">
              <div className="text-sm">
                <p className="text-muted-foreground">Total Items</p>
                <p className="text-2xl font-bold">{scannedItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
              </div>
              <button className="w-full btn-primary flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Submit
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
