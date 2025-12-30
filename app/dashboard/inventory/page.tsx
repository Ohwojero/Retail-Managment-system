"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Search, AlertTriangle, ArrowRight } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_INVENTORY = [
  {
    id: "1",
    sku: "SKU001",
    product: "Widget A",
    warehouse: "Main Store",
    onHand: 450,
    reserved: 30,
    available: 420,
    reorderPoint: 50,
    status: "healthy",
  },
  {
    id: "2",
    sku: "SKU002",
    product: "Widget B",
    warehouse: "Main Store",
    onHand: 12,
    reserved: 5,
    available: 7,
    reorderPoint: 20,
    status: "low",
  },
  {
    id: "3",
    sku: "SKU003",
    product: "Gadget Pro",
    warehouse: "Branch 1",
    onHand: 65,
    reserved: 10,
    available: 55,
    reorderPoint: 30,
    status: "healthy",
  },
  {
    id: "4",
    sku: "SKU004",
    product: "Accessory X",
    warehouse: "Warehouse",
    onHand: 220,
    reserved: 15,
    available: 205,
    reorderPoint: 100,
    status: "healthy",
  },
]

export default function InventoryPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const itemsPerPage = 10

  const filteredInventory = DEMO_INVENTORY.filter(
    (item) =>
      item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage)
  const paginatedInventory = filteredInventory.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground mt-2 text-lg">Real-time stock levels across all warehouses</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={() => router.push("/dashboard/transfers")}
            className="px-4 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            Transfers
          </button>
          <button
            onClick={() => router.push("/dashboard/inventory/cycle-count")}
            className="btn-primary shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            Cycle Count
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search inventory by product or SKU..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
            setCurrentPage(1)
          }}
          className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
        />
      </div>

      {/* Table */}
      <div className="card-base overflow-hidden rounded-xl">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">SKU</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Warehouse</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">On Hand</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Reserved</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Available</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedInventory.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium">{item.sku}</td>
                  <td className="px-6 py-4 text-sm font-medium">{item.product}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{item.warehouse}</td>
                  <td className="px-6 py-4 text-sm font-medium">{item.onHand}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{item.reserved}</td>
                  <td className="px-6 py-4 text-sm font-medium text-secondary">{item.available}</td>
                  <td className="px-6 py-4">
                    {item.status === "low" ? (
                      <div className="flex items-center gap-1 text-warning text-sm font-medium">
                        <AlertTriangle className="w-4 h-4" />
                        Low Stock
                      </div>
                    ) : (
                      <span className="text-success text-sm font-medium">✓ Healthy</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4 p-4">
          {paginatedInventory.map((item) => (
            <div key={item.id} className="card-base p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{item.product}</h3>
                  <p className="text-sm text-muted-foreground">{item.sku}</p>
                  <p className="text-sm text-muted-foreground">{item.warehouse}</p>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                <div>On Hand: <span className="font-medium">{item.onHand}</span></div>
                <div>Reserved: <span className="text-muted-foreground">{item.reserved}</span></div>
                <div>Available: <span className="font-medium text-secondary">{item.available}</span></div>
                <div className="flex items-center gap-1">
                  {item.status === "low" ? (
                    <>
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      <span className="text-warning font-medium">Low Stock</span>
                    </>
                  ) : (
                    <span className="text-success font-medium">✓ Healthy</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={filteredInventory.length}
        />
      </div>
    </div>
  )
}
