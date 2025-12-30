"use client"

import { Bell, User, Search } from "lucide-react"

export function TopNav() {
  return (
    <header className="sticky top-0 bg-card border-b border-border z-40">
      <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
        <div className="flex items-center">
          <img src="/placeholder-logo.svg" alt="Retail Management System Logo" className="h-8 w-auto" />
        </div>
        <div className="max-w-md w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
        </div>
        <div className="flex items-center">
          <div className="flex items-center gap-6">
            <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-border">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-semibold">
                JD
              </div>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
