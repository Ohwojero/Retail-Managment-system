"use client"

import { useState } from "react"
import { ArrowLeft, Edit2, Trash2, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function WarehouseDetailsPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "stock" | "transfers">("overview")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/warehouses" className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Main Store</h1>
            <p className="text-muted-foreground mt-2">MS-001 • New York, NY</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2">
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
          <button className="px-4 py-2 border border-destructive rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Items", value: "850", change: "+12.5%" },
          { label: "Stock Value", value: "$245K", change: "+8.2%" },
          { label: "Low Stock Items", value: "12", change: "-2.1%" },
          { label: "Last Counted", value: "Jan 10", change: "4 days ago" },
        ].map((stat, idx) => (
          <div key={idx} className="card-base p-4">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-bold mt-2">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="card-base">
        <div className="border-b border-border flex">
          {(["overview", "stock", "transfers"] as const).map((tab) => (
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
          {activeTab === "overview" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Location</p>
                  <p className="font-medium">New York, NY, USA</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Type</p>
                  <p className="font-medium">Retail Store</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Manager</p>
                  <p className="font-medium">John Smith</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Status</p>
                  <p className="font-medium text-success">Active</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "stock" && (
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">View warehouse stock details</p>
            </div>
          )}

          {activeTab === "transfers" && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No recent transfers</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
