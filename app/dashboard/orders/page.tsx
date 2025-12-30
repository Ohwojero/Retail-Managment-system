"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus, Search, Eye } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_ORDERS = [
  {
    id: "1",
    poNumber: "PO-2024-001",
    supplier: "Supplier A",
    items: 5,
    total: "$2,500",
    status: "draft",
  },
  {
    id: "2",
    poNumber: "PO-2024-002",
    supplier: "Supplier B",
    items: 3,
    total: "$1,800",
    status: "sent",
  },
  {
    id: "3",
    poNumber: "PO-2024-003",
    supplier: "Supplier A",
    items: 4,
    total: "$3,200",
    status: "received",
  },
]

const statusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700",
  sent: "bg-cyan-50 text-cyan-700",
  received: "bg-emerald-50 text-emerald-700",
}

export default function OrdersPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(DEMO_ORDERS.length / itemsPerPage)
  const paginatedOrders = DEMO_ORDERS.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="space-y-6 pb-12 overflow-x-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Purchase Orders</h1>
          <p className="text-muted-foreground mt-2 text-lg">Create and manage purchase orders from suppliers</p>
        </div>
        <button
          onClick={() => router.push("/dashboard/orders/new")}
          className="btn-primary flex items-center gap-2 shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          New Order
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search orders..."
          className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
        />
      </div>

      <div className="card-base overflow-hidden rounded-xl">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">PO #</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Supplier</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Items</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Total</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedOrders.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium">{order.poNumber}</td>
                  <td className="px-6 py-4 text-sm font-medium">{order.supplier}</td>
                  <td className="px-6 py-4 text-sm">{order.items}</td>
                  <td className="px-6 py-4 text-sm font-medium">{order.total}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${
                        statusColors[order.status as keyof typeof statusColors]
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => router.push(`/dashboard/orders/${order.id}`)}
                      className="p-2 hover:bg-cyan-100 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4 text-cyan-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4 p-4">
          {paginatedOrders.map((order) => (
            <div key={order.id} className="card-base p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{order.poNumber}</h3>
                  <p className="text-sm text-muted-foreground">{order.supplier}</p>
                </div>
                <button
                  onClick={() => router.push(`/dashboard/orders/${order.id}`)}
                  className="p-2 hover:bg-cyan-100 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4 text-cyan-600" />
                </button>
              </div>
              <div className="mt-2 flex justify-between items-center">
                <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${statusColors[order.status as keyof typeof statusColors]}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
                <span className="font-medium">{order.total}</span>
              </div>
              <p className="text-sm">Items: {order.items}</p>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={DEMO_ORDERS.length}
        />
      </div>
    </div>
  )
}
