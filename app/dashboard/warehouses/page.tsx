"use client"

import { useState } from "react"
import { Plus, MapPin, Edit2, Trash2 } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_WAREHOUSES = [
  {
    id: "1",
    name: "Main Store",
    code: "MS-001",
    type: "store",
    location: "New York, NY",
    stockValue: "$245,000",
    items: 850,
    isPrimary: true,
  },
  {
    id: "2",
    name: "Branch 1",
    code: "BR-001",
    type: "store",
    location: "Los Angeles, CA",
    stockValue: "$180,000",
    items: 620,
    isPrimary: false,
  },
  {
    id: "3",
    name: "Central Warehouse",
    code: "WH-001",
    type: "warehouse",
    location: "Chicago, IL",
    stockValue: "$520,000",
    items: 2400,
    isPrimary: false,
  },
]

export default function WarehousesPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(DEMO_WAREHOUSES.length / itemsPerPage)
  const paginatedWarehouses = DEMO_WAREHOUSES.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const typeColors: Record<string, string> = {
    store: "bg-secondary/10 text-secondary",
    warehouse: "bg-primary/10 text-primary",
    distribution_center: "bg-warning/10 text-warning",
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Warehouses</h1>
          <p className="text-muted-foreground mt-2">Manage locations and inventory hubs</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Warehouse
        </button>
      </div>

      {/* Warehouse Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedWarehouses.map((warehouse) => (
          <div key={warehouse.id} className="card-base p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold">{warehouse.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{warehouse.code}</p>
              </div>
              {warehouse.isPrimary && (
                <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded">Primary</span>
              )}
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{warehouse.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${typeColors[warehouse.type]}`}>
                  {warehouse.type.replace("_", " ").toUpperCase()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-muted rounded-lg">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Stock Value</p>
                <p className="font-bold">{warehouse.stockValue}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Items</p>
                <p className="font-bold">{warehouse.items}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2 text-sm">
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button className="p-2 border border-destructive/20 rounded-lg hover:bg-destructive/10 transition-colors">
                <Trash2 className="w-4 h-4 text-destructive" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={DEMO_WAREHOUSES.length}
        />
      )}
    </div>
  )
}
