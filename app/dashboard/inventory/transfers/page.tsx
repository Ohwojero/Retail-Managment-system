"use client"

import { useState } from "react"
import { Plus, ArrowRight } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_TRANSFERS = [
  {
    id: "1",
    transferNumber: "ST-2024-001",
    from: "Main Store",
    to: "Branch 1",
    items: 3,
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "2",
    transferNumber: "ST-2024-002",
    from: "Warehouse",
    to: "Main Store",
    items: 5,
    status: "in_transit",
    date: "2024-01-14",
  },
  {
    id: "3",
    transferNumber: "ST-2024-003",
    from: "Main Store",
    to: "Branch 2",
    items: 2,
    status: "received",
    date: "2024-01-13",
  },
]

const statusColors: Record<string, string> = {
  pending: "bg-warning/10 text-warning",
  in_transit: "bg-secondary/10 text-secondary",
  received: "bg-success/10 text-success",
}

export default function TransfersPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(DEMO_TRANSFERS.length / itemsPerPage)
  const paginatedTransfers = DEMO_TRANSFERS.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Stock Transfers</h1>
          <p className="text-muted-foreground mt-2">Move inventory between warehouses</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Transfer
        </button>
      </div>

      {/* Transfer Form Modal */}
      <div className="card-base p-6">
        <h2 className="text-lg font-semibold mb-4">Create Transfer</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">From Warehouse</label>
              <select className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                <option>Main Store</option>
                <option>Branch 1</option>
                <option>Branch 2</option>
                <option>Warehouse</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">To Warehouse</label>
              <select className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                <option>Select destination</option>
                <option>Main Store</option>
                <option>Branch 1</option>
                <option>Branch 2</option>
                <option>Warehouse</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Reason</label>
            <input
              type="text"
              placeholder="e.g., Stock balancing, customer demand..."
              className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
              Cancel
            </button>
            <button className="flex-1 btn-primary">Continue</button>
          </div>
        </div>
      </div>

      {/* Transfers List */}
      <div className="card-base overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-border bg-muted">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Transfer #</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Route</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Items</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransfers.map((transfer) => (
              <tr key={transfer.id} className="border-b border-border hover:bg-muted">
                <td className="px-6 py-4 text-sm font-mono">{transfer.transferNumber}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span>{transfer.from}</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    <span>{transfer.to}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{transfer.items}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{transfer.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded text-xs font-semibold ${statusColors[transfer.status]}`}
                  >
                    {transfer.status.replace("_", " ").charAt(0).toUpperCase() +
                      transfer.status.slice(1).replace("_", " ")}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-secondary hover:underline">View</button>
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
          totalItems={DEMO_TRANSFERS.length}
        />
      </div>
    </div>
  )
}
