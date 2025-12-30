"use client"

import { useState } from "react"
import { User, Lock, Bell, Shield } from "lucide-react"

const settingsTabs = [
  { id: "account", label: "Account", icon: User },
  { id: "security", label: "Security", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "roles", label: "Roles & Permissions", icon: Shield },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2 text-sm md:text-base">Manage your system and preferences</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Tabs */}
        <div className="w-full">
          <div className="card-base p-4">
            <div className="flex flex-col gap-2">
              {settingsTabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-left ${
                      activeTab === tab.id ? "bg-secondary text-secondary-foreground" : "hover:bg-muted"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 card-base p-4 md:p-8">
          {activeTab === "account" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-4">Account Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Admin User"
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="admin@example.com"
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "roles" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-4">Manage Roles & Permissions</h2>
                <div className="space-y-4">
                  {["Admin", "Manager", "Staff", "Viewer"].map((role) => (
                    <div
                      key={role}
                      className="p-4 border border-border rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    >
                      <p className="font-medium">{role}</p>
                      <p className="text-sm text-muted-foreground mt-1">Click to edit permissions</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab !== "account" && activeTab !== "roles" && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Content coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
