"use client"

import { useState } from "react"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

interface POLine {
  id: string
  productSku: string
  quantity: number
  unitPrice: number
  total: number
}

export default function NewPurchaseOrderPage() {
  const [formData, setFormData] = useState({
    supplierId: "",
    warehouseId: "",
    expectedDeliveryDate: "",
    notes: "",
  })

  const [lines, setLines] = useState<POLine[]>([])
  const [newLine, setNewLine] = useState<Partial<POLine>>({ quantity: 1, unitPrice: 0 })

  const handleAddLine = () => {
    if (newLine.productSku && newLine.quantity && newLine.unitPrice) {
      const line: POLine = {
        id: Math.random().toString(),
        productSku: newLine.productSku || "",
        quantity: newLine.quantity || 0,
        unitPrice: newLine.unitPrice || 0,
        total: (newLine.quantity || 0) * (newLine.unitPrice || 0),
      }
      setLines([...lines, line])
      setNewLine({ quantity: 1, unitPrice: 0 })
    }
  }

  const handleRemoveLine = (id: string) => {
    setLines(lines.filter((line) => line.id !== id))
  }

  const updateLine = (id: string, key: string, value: number | string) => {
    setLines(
      lines.map((line) => {
        if (line.id === id) {
          const updated = { ...line, [key]: value }
          if (key === "quantity" || key === "unitPrice") {
            updated.total = (updated.quantity || 0) * (updated.unitPrice || 0)
          }
          return updated
        }
        return line
      }),
    )
  }

  const totalAmount = lines.reduce((sum, line) => sum + line.total, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/orders" className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Create Purchase Order</h1>
          <p className="text-muted-foreground mt-2">Order inventory from suppliers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Info */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Order Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Supplier *</label>
                  <select
                    value={formData.supplierId}
                    onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  >
                    <option>Select supplier</option>
                    <option>Supplier A</option>
                    <option>Supplier B</option>
                    <option>Supplier C</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Warehouse *</label>
                  <select
                    value={formData.warehouseId}
                    onChange={(e) => setFormData({ ...formData, warehouseId: e.target.value })}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  >
                    <option>Select warehouse</option>
                    <option>Main Store</option>
                    <option>Branch 1</option>
                    <option>Warehouse</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Expected Delivery Date</label>
                <input
                  type="date"
                  value={formData.expectedDeliveryDate}
                  onChange={(e) => setFormData({ ...formData, expectedDeliveryDate: e.target.value })}
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Special instructions, packaging, etc..."
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none h-20"
                />
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Order Items</h2>

            {lines.length > 0 && (
              <div className="mb-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-muted">
                    <tr>
                      <th className="px-4 py-2 text-left">SKU</th>
                      <th className="px-4 py-2 text-right">Qty</th>
                      <th className="px-4 py-2 text-right hidden sm:table-cell">Unit Price</th>
                      <th className="px-4 py-2 text-right">Total</th>
                      <th className="px-4 py-2 text-center hidden md:table-cell">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line) => (
                      <tr key={line.id} className="border-b border-border hover:bg-muted">
                        <td className="px-4 py-2 font-mono">{line.productSku}</td>
                        <td className="px-4 py-2 text-right">
                          <input
                            type="number"
                            value={line.quantity}
                            onChange={(e) => updateLine(line.id, "quantity", Number.parseInt(e.target.value))}
                            className="w-16 px-2 py-1 bg-input border border-border rounded text-right"
                          />
                        </td>
                        <td className="px-4 py-2 text-right hidden sm:table-cell">
                          <div className="flex items-center">
                            <span className="mr-1">$</span>
                            <input
                              type="number"
                              value={line.unitPrice}
                              onChange={(e) => updateLine(line.id, "unitPrice", Number.parseFloat(e.target.value))}
                              className="w-20 px-2 py-1 bg-input border border-border rounded text-right"
                              step="0.01"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-2 text-right font-semibold">${line.total.toFixed(2)}</td>
                        <td className="px-4 py-2 text-center hidden md:table-cell">
                          <button
                            onClick={() => handleRemoveLine(line.id)}
                            className="p-1 hover:bg-destructive/10 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Add New Line */}
            <div className="space-y-3 p-4 bg-muted rounded-lg">
              <h3 className="font-medium">Add Item</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="SKU"
                  value={newLine.productSku || ""}
                  onChange={(e) => setNewLine({ ...newLine, productSku: e.target.value })}
                  className="px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  value={newLine.quantity || ""}
                  onChange={(e) => setNewLine({ ...newLine, quantity: Number.parseInt(e.target.value) })}
                  className="px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <div className="flex items-center sm:col-span-2 lg:col-span-1">
                  <span className="px-3 py-2 bg-background border border-border border-r-0 rounded-l-lg">$</span>
                  <input
                    type="number"
                    placeholder="Price"
                    value={newLine.unitPrice || ""}
                    onChange={(e) => setNewLine({ ...newLine, unitPrice: Number.parseFloat(e.target.value) })}
                    step="0.01"
                    className="flex-1 px-3 py-2 bg-background border border-border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddLine}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 sm:col-span-2 lg:col-span-1"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Summary */}
          <div className="card-base p-6">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items</span>
                <span className="font-medium">{lines.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-medium">{lines.reduce((sum, line) => sum + line.quantity, 0)}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-medium">Total</span>
                <span className="text-2xl font-bold text-secondary">${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="card-base p-6 space-y-3">
            <button className="w-full btn-primary">Create Order</button>
            <Link
              href="/dashboard/orders"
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
