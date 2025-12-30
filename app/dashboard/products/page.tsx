"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus, Search, Filter, Edit2, Trash2 } from "lucide-react"
import { Pagination } from "@/components/common/pagination"

const DEMO_PRODUCTS = [
  {
    id: "1",
    sku: "SKU001",
    name: "Widget A",
    category: "Hardware",
    stock: 450,
    status: "In Stock",
    price: "$49.99",
  },
  {
    id: "2",
    sku: "SKU002",
    name: "Widget B",
    category: "Hardware",
    stock: 12,
    status: "Low Stock",
    price: "$39.99",
  },
  {
    id: "3",
    sku: "SKU003",
    name: "Gadget Pro",
    category: "Electronics",
    stock: 0,
    status: "Out of Stock",
    price: "$199.99",
  },
  {
    id: "4",
    sku: "SKU004",
    name: "Accessory X",
    category: "Accessories",
    stock: 220,
    status: "In Stock",
    price: "$24.99",
  },
  {
    id: "5",
    sku: "SKU005",
    name: "Premium Bundle",
    category: "Hardware",
    stock: 85,
    status: "In Stock",
    price: "$89.99",
  },
]

export default function ProductsPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const itemsPerPage = 10

  const filteredProducts = DEMO_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-emerald-50 text-emerald-700"
      case "Low Stock":
        return "bg-amber-50 text-amber-700"
      case "Out of Stock":
        return "bg-red-50 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-6 pb-12 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground mt-2 text-lg">Manage your product catalog and variants</p>
        </div>
        <button
          onClick={() => router.push("/dashboard/products/new")}
          className="btn-primary flex items-center gap-2 shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          New Product
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products by name or SKU..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
          />
        </div>
        <button className="px-4 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 whitespace-nowrap">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="card-base overflow-hidden rounded-xl">
        <div className="hidden md:block overflow-auto">
          <table className="w-full min-w-[800px] ">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">SKU</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Stock</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium">{product.sku}</td>
                  <td className="px-6 py-4 text-sm font-medium">{product.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-medium">{product.stock}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusColor(
                        product.status,
                      )}`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{product.price}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => router.push(`/dashboard/products/${product.id}`)}
                        className="p-2 hover:bg-cyan-100 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-cyan-600" />
                      </button>
                      <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4 p-4">
          {paginatedProducts.map((product) => (
            <div key={product.id} className="card-base p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.sku}</p>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => router.push(`/dashboard/products/${product.id}`)}
                    className="p-2 hover:bg-cyan-100 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4 text-cyan-600" />
                  </button>
                  <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
              <div className="mt-2 flex justify-between items-center">
                <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusColor(product.status)}`}>
                  {product.status}
                </span>
                <span className="font-medium">{product.price}</span>
              </div>
              <p className="text-sm">Stock: {product.stock}</p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={filteredProducts.length}
        />
      </div>
    </div>
  )
}
