"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  MessageSquare,
  ArrowLeft,
  Plus,
  Shield,
  TrendingUp,
  Eye,
  MoreVertical,
  Tag,
} from "lucide-react"
import { useState } from "react"

export default function DisputesPage() {
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")

  const disputes = [
    {
      id: "DSP-2025-001",
      transactionId: "TXN-2025-001",
      merchant: "TechHub Store",
      amount: 15000,
      status: "resolved",
      createdDate: "2025-03-15",
      resolvedDate: "2025-03-18",
      reason: "Product quality mismatch",
      description:
        "Received laptop accessory with damaged packaging and non-functional components. Merchant offered immediate replacement.",
      resolution: "Full refund approved. Merchant provided ₦15,000 compensation plus replacement item.",
      rating: "Positive",
      evidence: ["Receipt", "Photos of damage", "Chat conversation"],
    },
    {
      id: "DSP-2025-002",
      transactionId: "TXN-2025-003",
      merchant: "Coffee Corner",
      amount: 8500,
      status: "in_progress",
      createdDate: "2025-03-20",
      reason: "Wrong item delivered",
      description: "Ordered espresso but received americano. Merchant did not respond to initial complaint.",
      resolution: "Under review. Merchant response pending.",
      evidence: ["Order confirmation", "Photo evidence"],
    },
    {
      id: "DSP-2025-003",
      transactionId: "TXN-2025-004",
      merchant: "Professional Services Co.",
      amount: 120000,
      status: "resolved",
      createdDate: "2025-03-10",
      resolvedDate: "2025-03-12",
      reason: "Service not rendered",
      description:
        "Consulting meeting scheduled was cancelled without notice. Invoice issued despite service not being provided.",
      resolution: "Merchant issued credit note for ₦120,000 and rescheduled service for free.",
      rating: "Positive",
      evidence: ["Invoice", "Calendar invite", "Email confirmation"],
    },
  ]

  const filteredDisputes = disputes.filter((dispute) => {
    if (filterStatus === "all") return true
    return dispute.status === filterStatus
  })

  const selectedDisputeData = disputes.find((d) => d.id === selectedDispute)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return <CheckCircle className="h-5 w-5 text-emerald-500" />
      case "in_progress":
        return <Clock className="h-5 w-5 text-amber-500" />
      case "pending":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "resolved":
        return "Resolved"
      case "in_progress":
        return "In Progress"
      case "pending":
        return "Pending"
      default:
        return status
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-morphism border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
              <Link href="/dashboard" className="flex items-center">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <h1 className="text-xl font-bold text-foreground">Dispute Resolution</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Dispute Resolution Center</h1>
            <p className="text-muted-foreground text-lg">
              All disputes are handled transparently with full documentation and fair resolution. PayVeri mediates all disputes.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="premium-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Total Disputes</p>
                    <p className="text-3xl font-bold text-foreground">{disputes.length}</p>
                  </div>
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="premium-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Resolved</p>
                    <p className="text-3xl font-bold text-emerald-600">
                      {disputes.filter((d) => d.status === "resolved").length}
                    </p>
                  </div>
                  <CheckCircle className="h-6 w-6 text-emerald-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="premium-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">In Progress</p>
                    <p className="text-3xl font-bold text-amber-600">
                      {disputes.filter((d) => d.status === "in_progress").length}
                    </p>
                  </div>
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="premium-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Resolution Rate</p>
                    <p className="text-3xl font-bold text-foreground">98%</p>
                  </div>
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Disputes List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Filter */}
              <div className="flex items-center space-x-2 mb-4 overflow-x-auto pb-2">
                <Tag className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                {["all", "resolved", "in_progress", "pending"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      filterStatus === status
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {status === "all" ? "All" : getStatusLabel(status)}
                  </button>
                ))}
              </div>

              {/* Disputes */}
              {filteredDisputes.length > 0 ? (
                filteredDisputes.map((dispute) => (
                  <Card
                    key={dispute.id}
                    className={`premium-card cursor-pointer transition-all hover:border-primary/50 ${
                      selectedDispute === dispute.id ? "border-primary bg-primary/5" : ""
                    }`}
                    onClick={() => setSelectedDispute(dispute.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="mt-1">{getStatusIcon(dispute.status)}</div>

                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <p className="font-semibold text-foreground">{dispute.merchant}</p>
                              <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded">
                                {dispute.id}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{dispute.reason}</p>
                            <p className="text-xs text-muted-foreground">
                              Created: {dispute.createdDate}
                              {dispute.resolvedDate && ` • Resolved: ${dispute.resolvedDate}`}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-foreground">₦{dispute.amount.toLocaleString()}</p>
                          <p className="text-xs text-emerald-600 mt-1">{getStatusLabel(dispute.status)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="premium-card text-center py-12">
                  <CardContent>
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No disputes found</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Dispute Details */}
            <div className="lg:col-span-1">
              {selectedDisputeData ? (
                <div className="space-y-4 sticky top-24">
                  <Card className="premium-card border-2 border-blue-500/30">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{selectedDisputeData.id}</CardTitle>
                        {getStatusIcon(selectedDisputeData.status)}
                      </div>
                      <CardDescription>{selectedDisputeData.merchant}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      {/* Dispute Info */}
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Amount</p>
                          <p className="text-2xl font-bold text-foreground">₦{selectedDisputeData.amount.toLocaleString()}</p>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Status</p>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(selectedDisputeData.status)}
                            <span className="font-semibold text-foreground">
                              {getStatusLabel(selectedDisputeData.status)}
                            </span>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Reason</p>
                          <p className="text-foreground font-medium">{selectedDisputeData.reason}</p>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Description</p>
                          <p className="text-sm text-foreground">{selectedDisputeData.description}</p>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Resolution</p>
                          <p className="text-sm text-foreground">{selectedDisputeData.resolution}</p>
                        </div>

                        {selectedDisputeData.resolvedDate && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Resolved Date</p>
                            <p className="text-foreground">{selectedDisputeData.resolvedDate}</p>
                          </div>
                        )}
                      </div>

                      {/* Evidence */}
                      <div className="pt-4 border-t border-border">
                        <p className="text-sm font-semibold text-foreground mb-3">Evidence</p>
                        <div className="space-y-2">
                          {selectedDisputeData.evidence.map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-2 p-2 bg-muted/30 rounded">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm text-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      {selectedDisputeData.status !== "resolved" && (
                        <div className="space-y-2 pt-4 border-t border-border">
                          <Button className="w-full btn-primary hover-lift" size="sm">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            View Messages
                          </Button>
                          <Button variant="outline" className="w-full hover-lift" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            Full Details
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Resolution Info */}
                  <Card className="premium-card bg-emerald-50/30 border-emerald-200/30">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-3">
                        <Shield className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-foreground text-sm mb-1">Protected by PayVeri</p>
                          <p className="text-xs text-muted-foreground">
                            All disputes are mediated by PayVeri. We ensure fair resolution for both parties with full transparency.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card className="premium-card h-full flex items-center justify-center">
                  <CardContent className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select a dispute to view details</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
