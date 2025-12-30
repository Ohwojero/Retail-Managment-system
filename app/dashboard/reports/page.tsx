"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus, Download, BarChart3, LineChartIcon } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Pagination } from "@/components/common/pagination"

const inventoryReportData = [
  { name: "Jan", value: 245000, items: 850 },
  { name: "Feb", value: 268000, items: 920 },
  { name: "Mar", value: 289000, items: 1050 },
  { name: "Apr", value: 312000, items: 1180 },
  { name: "May", value: 298000, items: 1100 },
  { name: "Jun", value: 325000, items: 1250 },
]

const categoryDistribution = [
  { name: "Hardware", value: 45, color: "#06B6D4" },
  { name: "Electronics", value: 30, color: "#10B981" },
  { name: "Accessories", value: 15, color: "#F59E0B" },
  { name: "Clothing", value: 10, color: "#8B5CF6" },
]

const DEMO_REPORTS = [
  {
    id: "1",
    name: "Stock Valuation",
    type: "inventory",
    frequency: "weekly",
    lastRun: "2024-01-15",
    nextRun: "2024-01-22",
    status: "completed",
  },
  {
    id: "2",
    name: "Low Stock Alert",
    type: "alert",
    frequency: "daily",
    lastRun: "2024-01-15 09:00",
    nextRun: "2024-01-16 09:00",
    status: "scheduled",
  },
  {
    id: "3",
    name: "Supplier Performance",
    type: "purchasing",
    frequency: "monthly",
    lastRun: "2024-01-01",
    nextRun: "2024-02-01",
    status: "scheduled",
  },
  {
    id: "4",
    name: "Sales by Category",
    type: "sales",
    frequency: "monthly",
    lastRun: "2024-01-01",
    nextRun: "2024-02-01",
    status: "scheduled",
  },
]

const typeIcons: Record<string, typeof BarChart3> = {
  inventory: BarChart3,
  alert: BarChart3,
  purchasing: LineChartIcon,
  sales: LineChartIcon,
}

export default function ReportsPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(DEMO_REPORTS.length / itemsPerPage)
  const paginatedReports = DEMO_REPORTS.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <div className="space-y-6 pb-12 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Generate, schedule, and download inventory reports
          </p>
        </div>

        <button
          onClick={() => router.push("/dashboard/reports/new")}
          className="btn-primary flex items-center gap-2 shadow-md hover:shadow-lg w-full sm:w-auto justify-center"
        >
          <Plus className="w-5 h-5" />
          New Report
        </button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inventory Trend */}
        <div className="card-base p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-6">
            Inventory Value Trend
          </h2>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={inventoryReportData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#06B6D4"
                  name="Inventory Value"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card-base p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-6">
            Category Distribution
          </h2>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Scheduled Reports</h2>

        <div className="card-base rounded-xl">
          <div className="hidden md:block relative w-full max-h-[70vh]">
            <table className="min-w-[900px] w-full">
              <thead className="sticky top-0 z-10 bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Report Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Frequency
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Last Run
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedReports.map((report) => {
                  const Icon =
                    typeIcons[report.type as keyof typeof typeIcons]

                  return (
                    <tr
                      key={report.id}
                      className="border-b border-border hover:bg-muted/50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-cyan-600" />
                          <span className="text-sm font-medium">
                            {report.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm capitalize">
                        {report.type}
                      </td>

                      <td className="px-6 py-4 text-sm capitalize">
                        <span className="inline-flex px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-medium">
                          {report.frequency}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm">
                        {report.lastRun}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${
                            report.status === "completed"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-cyan-50 text-cyan-700"
                          }`}
                        >
                          {report.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            router.push(
                              `/dashboard/reports/${report.id}`
                            )
                          }
                          className="text-secondary hover:underline flex items-center gap-1"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4 p-4">
            {paginatedReports.map((report) => {
              const Icon =
                typeIcons[report.type as keyof typeof typeIcons]

              return (
                <div key={report.id} className="card-base p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4 text-cyan-600" />
                        <h3 className="font-semibold">{report.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground capitalize">{report.type}</p>
                    </div>
                    <button
                      onClick={() =>
                        router.push(
                          `/dashboard/reports/${report.id}`
                        )
                      }
                      className="text-secondary hover:underline flex items-center gap-1"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="inline-flex px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-medium capitalize">
                      {report.frequency}
                    </span>
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${
                        report.status === "completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-cyan-50 text-cyan-700"
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>
                  <p className="text-sm mt-1">Last Run: {report.lastRun}</p>
                </div>
              )
            })}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            totalItems={DEMO_REPORTS.length}
          />
        </div>
      </div>
    </div>
  )
}
