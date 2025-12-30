"use client"

import { Plus, Link2, Settings, ExternalLink } from "lucide-react"

const INTEGRATIONS = [
  {
    id: "1",
    name: "Stripe Payments",
    description: "Accept payments and manage transactions",
    status: "connected",
    icon: "💳",
  },
  {
    id: "2",
    name: "SendGrid Email",
    description: "Send automated emails and notifications",
    status: "connected",
    icon: "📧",
  },
  {
    id: "3",
    name: "AWS S3 Storage",
    description: "Cloud storage for product images and reports",
    status: "disconnected",
    icon: "☁️",
  },
  {
    id: "4",
    name: "Slack Notifications",
    description: "Get inventory alerts in Slack",
    status: "disconnected",
    icon: "🔔",
  },
]

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Integrations</h1>
          <p className="text-muted-foreground mt-2">Connect third-party services to enhance functionality</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Integration
        </button>
      </div>      

      {/* Connected Integrations */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Connected Services</h2>
        <div className="grid grid-cols-1 gap-4">
          {INTEGRATIONS.filter((i) => i.status === "connected").map((integration) => (
            <div key={integration.id} className="card-base p-6 border-l-4 border-success">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{integration.icon}</span>
                  <div>
                    <h3 className="font-semibold">{integration.name}</h3>
                    <p className="text-xs text-success font-medium">Connected</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{integration.description}</p>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2 text-sm">
                  <Settings className="w-4 h-4" />
                  Configure
                </button>
                <button className="px-3 py-2 border border-destructive/20 rounded-lg hover:bg-destructive/10 transition-colors text-destructive text-sm">
                  Disconnect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Integrations */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Available Integrations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INTEGRATIONS.filter((i) => i.status === "disconnected").map((integration) => (
            <div key={integration.id} className="card-base p-6 opacity-75">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{integration.icon}</span>
                  <div>
                    <h3 className="font-semibold">{integration.name}</h3>
                    <p className="text-xs text-muted-foreground font-medium">Not connected</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{integration.description}</p>
              <button className="w-full px-4 py-2 border border-secondary rounded-lg text-secondary hover:bg-secondary/5 transition-colors flex items-center justify-center gap-2">
                <Link2 className="w-4 h-4" />
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* API Documentation */}
      <div className="card-base p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">API Documentation</h3>
            <p className="text-sm text-muted-foreground">Build custom integrations using our REST API and webhooks</p>
          </div>
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            View Docs
          </button>
        </div>
      </div>
    </div>
  )
}
