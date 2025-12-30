"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Pagination } from "@/components/common/pagination"

const DEMO_WAREHOUSE_STOCK = [
  {
    id: "1",
    sku: "SKU001",
    product: "Widget A",
    onHand: 450,
    reserved: 30,
    available: 420,
    reorderPoint: 50,
    lastCounted: "2024-01-10",
    status: "healthy",
  },
  {
    id: "2",
    sku: "SKU002",
    product: "Widget B",
    onHand: 12,
    reserved: 5,
    available: 7,
    reorderPoint: 20,
    lastCounted: "2024-01-12",
    status: "low",
  },
  {
    id: "3",
    sku: "SKU003",
    product: "Gadget Pro",
    onHand: 0,
    reserved: 0,
    available: 0,
    reorderPoint: 30,
    lastCounted: "2024-01-08",
    status: "out",
  },
]

export default function WarehouseStockPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(DEMO_WAREHOUSE_STOCK.length / itemsPerPage)
  const paginatedStock = DEMO_WAREHOUSE_STOCK.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const statusColors: Record<string, string> = {
    healthy: "bg-success/10 text-success",
    low: "bg-warning/10 text-warning",
    out: "bg-destructive/10 text-destructive",
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/inventory" className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Main Store Inventory</h1>
          <p className="text-muted-foreground mt-2">Real-time stock levels and availability</p>
        </div>
      </div>

      {/* Stock Table */}
      <div className="card-base overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-border bg-muted">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">SKU</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Product</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">On Hand</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Reserved</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Available</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Reorder Point</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedStock.map((item) => (
              <tr key={item.id} className="border-b border-border hover:bg-muted">
                <td className="px-6 py-4 text-sm font-mono">{item.sku}</td>
                <td className="px-6 py-4 text-sm font-medium">{item.product}</td>
                <td className="px-6 py-4 text-sm text-right">{item.onHand}</td>
                <td className="px-6 py-4 text-sm text-right text-muted-foreground">{item.reserved}</td>
                <td className="px-6 py-4 text-sm text-right font-semibold">{item.available}</td>
                <td className="px-6 py-4 text-sm text-right text-muted-foreground">{item.reorderPoint}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded text-xs font-semibold ${statusColors[item.status]}`}
                  >
                    {item.status === "healthy" ? "Healthy" : item.status === "low" ? "Low Stock" : "Out of Stock"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={DEMO_WAREHOUSE_STOCK.length}
        />
      </div>
    </div>
  )
}
