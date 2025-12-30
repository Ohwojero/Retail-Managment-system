"use client"

import { useState } from "react"
import { ArrowLeft, MoreVertical, Package, Truck, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const DEMO_PO = {
  id: "po-1",
  poNumber: "PO-2024-001",
  supplier: "Supplier A",
  warehouse: "Main Store",
  status: "confirmed",
  date: "2024-01-15",
  expectedDelivery: "2024-01-25",
  totalAmount: 2500.0,
  lines: [
    {
      id: "1",
      sku: "SKU001",
      product: "Widget A",
      quantity: 50,
      unitPrice: 25.0,
      total: 1250.0,
      received: 0,
    },
    {
      id: "2",
      sku: "SKU002",
      product: "Widget B",
      quantity: 25,
      unitPrice: 50.0,
      total: 1250.0,
      received: 0,
    },
  ],
}

const statusSteps = [
  { status: "draft", label: "Draft", icon: Package },
  { status: "sent", label: "Sent", icon: Truck },
  { status: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "received", label: "Received", icon: CheckCircle2 },
]

export default function PurchaseOrderDetailsPage() {
  const [activeTab, setActiveTab] = useState<"details" | "items" | "receiving">("details")
  const [showReceivingModal, setShowReceivingModal] = useState(false)

  const currentStepIndex = statusSteps.findIndex((s) => s.status === DEMO_PO.status)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/orders" className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{DEMO_PO.poNumber}</h1>
            <p className="text-muted-foreground mt-2">{DEMO_PO.supplier}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Status Timeline */}
      <div className="card-base p-6">
        <h2 className="text-sm font-semibold mb-4 uppercase tracking-wide">Status</h2>
        <div className="flex items-center justify-between">
          {statusSteps.map((step, idx) => {
            const StepIcon = step.icon
            const isCompleted = idx <= currentStepIndex
            const isCurrent = idx === currentStepIndex

            return (
              <div key={step.status} className="flex flex-col items-center flex-1">
                <div className="flex items-center w-full">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isCompleted ? "bg-success text-white" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </div>
                  {idx < statusSteps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 transition-all ${
                        idx < currentStepIndex ? "bg-success" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
                <p className={`text-xs mt-2 font-medium ${isCurrent ? "text-secondary" : ""}`}>{step.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="card-base">
        <div className="border-b border-border flex">
          {(["details", "items", "receiving"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-secondary text-secondary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "details" && (
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Supplier</p>
                <p className="font-medium">{DEMO_PO.supplier}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Warehouse</p>
                <p className="font-medium">{DEMO_PO.warehouse}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Order Date</p>
                <p className="font-medium">{DEMO_PO.date}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Expected Delivery</p>
                <p className="font-medium">{DEMO_PO.expectedDelivery}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Amount</p>
                <p className="font-bold text-2xl text-secondary">${DEMO_PO.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          )}

          {activeTab === "items" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left">SKU</th>
                    <th className="px-4 py-3 text-left">Product</th>
                    <th className="px-4 py-3 text-right">Qty</th>
                    <th className="px-4 py-3 text-right">Unit Price</th>
                    <th className="px-4 py-3 text-right">Total</th>
                    <th className="px-4 py-3 text-right">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {DEMO_PO.lines.map((line) => (
                    <tr key={line.id} className="border-b border-border hover:bg-muted">
                      <td className="px-4 py-3 font-mono">{line.sku}</td>
                      <td className="px-4 py-3">{line.product}</td>
                      <td className="px-4 py-3 text-right">{line.quantity}</td>
                      <td className="px-4 py-3 text-right">${line.unitPrice.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right font-semibold">${line.total.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right">{line.received}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "receiving" && (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground mb-4">No items received yet</p>
              <button onClick={() => setShowReceivingModal(true)} className="btn-primary">
                Receive Goods
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Receiving Modal */}
      {showReceivingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card-base p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold mb-6">Receive Goods</h2>

            <div className="space-y-4 mb-6">
              {DEMO_PO.lines.map((line) => (
                <div key={line.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{line.product}</p>
                    <p className="text-sm text-muted-foreground">
                      {line.sku} • Qty: {line.quantity}
                    </p>
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Qty to receive"
                      className="w-24 px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowReceivingModal(false)}
                className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button onClick={() => setShowReceivingModal(false)} className="flex-1 btn-primary">
                Confirm Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
