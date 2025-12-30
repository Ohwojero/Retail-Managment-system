"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus, Truck, ChevronRight } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_ALL_TRANSFERS = [
  {
    id: "1",
    transferNumber: "ST-2024-001",
    from: "Main Store",
    to: "Branch 1",
    items: 3,
    status: "pending",
    date: "2024-01-15",
    createdBy: "John Doe",
    reason: "Stock balancing",
  },
  {
    id: "2",
    transferNumber: "ST-2024-002",
    from: "Warehouse",
    to: "Main Store",
    items: 5,
    status: "in_transit",
    date: "2024-01-14",
    createdBy: "Jane Smith",
    reason: "Customer demand",
  },
  {
    id: "3",
    transferNumber: "ST-2024-003",
    from: "Main Store",
    to: "Branch 2",
    items: 2,
    status: "received",
    date: "2024-01-13",
    createdBy: "Mike Johnson",
    reason: "New branch opening",
  },
  {
    id: "4",
    transferNumber: "ST-2024-004",
    from: "Branch 1",
    to: "Warehouse",
    items: 4,
    status: "pending",
    date: "2024-01-12",
    createdBy: "Sarah Lee",
    reason: "Redistribution",
  },
]

const statusColors: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  in_transit: "bg-cyan-50 text-cyan-700 border-cyan-200",
  received: "bg-emerald-50 text-emerald-700 border-emerald-200",
}

export default function TransfersMainPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedStatus, setSelectedStatus] = useState<"all" | "pending" | "in_transit" | "received">("all")
  const itemsPerPage = 10

  const filteredTransfers =
    selectedStatus === "all" ? DEMO_ALL_TRANSFERS : DEMO_ALL_TRANSFERS.filter((t) => t.status === selectedStatus)

  const totalPages = Math.ceil(filteredTransfers.length / itemsPerPage)
  const paginatedTransfers = filteredTransfers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Stock Transfers</h1>
          <p className="text-muted-foreground mt-2 text-lg">Move inventory between locations seamlessly</p>
        </div>
        <button
          onClick={() => router.push("/dashboard/transfers")}
          className="btn-primary flex items-center gap-2 shadow-md hover:shadow-lg w-full sm:w-auto justify-center"
        >
          <Plus className="w-5 h-5" />
          Create Transfer
        </button>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "in_transit", "received"] as const).map((status) => (
          <button
            key={status}
            onClick={() => {
              setSelectedStatus(status)
              setCurrentPage(1)
            }}
            className={`px-4 py-2 rounded-lg transition-colors font-medium text-sm ${
              selectedStatus === status
                ? "bg-secondary text-secondary-foreground shadow-md"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {status === "all"
              ? "All"
              : status === "in_transit"
                ? "In Transit"
                : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Transfers Card List - Mobile & Desktop */}
      <div className="space-y-4 lg:hidden">
        {paginatedTransfers.map((transfer) => (
          <div
            key={transfer.id}
            className="card-base p-5 rounded-xl hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => router.push(`/dashboard/transfers/${transfer.id}`)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-mono text-sm font-semibold text-secondary">{transfer.transferNumber}</p>
                <p className="text-sm text-muted-foreground mt-1">{transfer.date}</p>
              </div>
              <span
                className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold border ${statusColors[transfer.status]}`}
              >
                {transfer.status === "in_transit"
                  ? "In Transit"
                  : transfer.status.charAt(0).toUpperCase() + transfer.status.slice(1)}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <p className="text-sm">{transfer.from}</p>
              <Truck className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm">{transfer.to}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{transfer.items} items</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="card-base overflow-hidden rounded-xl hidden lg:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Transfer #</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">From → To</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Items</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Created By</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransfers.map((transfer) => (
                <tr key={transfer.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium">{transfer.transferNumber}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span>{transfer.from}</span>
                      <Truck className="w-4 h-4 text-muted-foreground" />
                      <span>{transfer.to}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{transfer.items}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{transfer.date}</td>
                  <td className="px-6 py-4 text-sm">{transfer.createdBy}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold border ${statusColors[transfer.status]}`}
                    >
                      {transfer.status === "in_transit"
                        ? "In Transit"
                        : transfer.status.charAt(0).toUpperCase() + transfer.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => router.push(`/dashboard/transfers/${transfer.id}`)}
                      className="text-secondary hover:underline font-medium"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={filteredTransfers.length}
        />
      </div>
    </div>
  )
}
