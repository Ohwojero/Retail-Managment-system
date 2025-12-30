"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus, CheckCircle2, Clock } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_CYCLE_COUNTS = [
  {
    id: "1",
    cycleNumber: "CC-2024-001",
    warehouse: "Main Store",
    status: "pending",
    scheduledDate: "2024-01-20",
    items: 45,
    counted: 0,
  },
  {
    id: "2",
    cycleNumber: "CC-2024-002",
    warehouse: "Branch 1",
    status: "in_progress",
    scheduledDate: "2024-01-18",
    items: 38,
    counted: 28,
  },
  {
    id: "3",
    cycleNumber: "CC-2024-003",
    warehouse: "Warehouse",
    status: "completed",
    scheduledDate: "2024-01-15",
    items: 120,
    counted: 120,
  },
]

const statusIcons: Record<string, typeof CheckCircle2> = {
  pending: Clock,
  in_progress: Clock,
  completed: CheckCircle2,
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  in_progress: "bg-cyan-50 text-cyan-700",
  completed: "bg-emerald-50 text-emerald-700",
}

export default function CycleCountPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(DEMO_CYCLE_COUNTS.length / itemsPerPage)
  const paginatedCounts = DEMO_CYCLE_COUNTS.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="space-y-6 pb-12 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Cycle Counts</h1>
          <p className="text-muted-foreground mt-2 text-lg">Physical inventory verification and reconciliation</p>
        </div>
        <button
          onClick={() => router.push("/dashboard/inventory/cycle-count/new")}
          className="btn-primary flex items-center gap-2 shadow-md hover:shadow-lg w-full sm:w-auto justify-center"
        >
          <Plus className="w-5 h-5" />
          Start Count
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card-gradient-orange p-6 rounded-xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">Pending</p>
              <p className="text-3xl font-bold mt-3">1</p>
            </div>
            <Clock className="w-6 h-6 opacity-80" />
          </div>
        </div>
        <div className="card-gradient-purple p-6 rounded-xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">In Progress</p>
              <p className="text-3xl font-bold mt-3">1</p>
            </div>
            <Clock className="w-6 h-6 opacity-80" />
          </div>
        </div>
        <div className="card-gradient-emerald p-6 rounded-xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">Completed</p>
              <p className="text-3xl font-bold mt-3">1</p>
            </div>
            <CheckCircle2 className="w-6 h-6 opacity-80" />
          </div>
        </div>
      </div>

      {/* Cycle Counts List */}
      <div className="card-base overflow-hidden rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Cycle #</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Warehouse</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Items</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Progress</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCounts.map((count) => {
                const Icon = statusIcons[count.status]
                const progress = (count.counted / count.items) * 100
                return (
                  <tr key={count.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-mono font-medium">{count.cycleNumber}</td>
                    <td className="px-6 py-4 text-sm font-medium">{count.warehouse}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {count.scheduledDate}
                    </td>
                    <td className="px-6 py-4 text-sm">{count.items} items</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2 max-w-xs">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-500 transition-all" style={{ width: `${progress}%` }} />
                        </div>
                        <span className="text-xs font-medium whitespace-nowrap">
                          {count.counted}/{count.items}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold ${statusColors[count.status]}`}
                      >
                        <Icon className="w-3 h-3" />
                        {count.status === "in_progress"
                          ? "In Progress"
                          : count.status.charAt(0).toUpperCase() + count.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => router.push(`/dashboard/inventory/cycle-count/${count.id}`)}
                        className="text-secondary hover:underline font-medium"
                      >
                        {count.status === "in_progress" ? "Continue" : "View"}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={DEMO_CYCLE_COUNTS.length}
        />
      </div>
    </div>
  )
}
