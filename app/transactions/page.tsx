"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  Eye,
  Filter,
  Search,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  MoreVertical,
  TrendingUp,
  ArrowLeft,
} from "lucide-react"
import { useState } from "react"

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  const mockTransactions = [
    {
      id: "TXN-2025-001",
      type: "sent",
      amount: 15000,
      currency: "NGN",
      merchant: "TechHub Store",
      merchantId: "M-00234",
      status: "completed",
      date: "2025-03-22",
      time: "14:32",
      description: "Payment for laptop accessories",
      reference: "ORD-987654",
      verificationStatus: "verified",
      receiptId: "RCP-2025-001",
    },
    {
      id: "TXN-2025-002",
      type: "received",
      amount: 50000,
      currency: "NGN",
      merchant: "Digital Solutions Ltd",
      merchantId: "M-00567",
      status: "completed",
      date: "2025-03-21",
      time: "10:15",
      description: "Refund for cancelled order",
      reference: "ORD-987653",
      verificationStatus: "verified",
      receiptId: "RCP-2025-002",
    },
    {
      id: "TXN-2025-003",
      type: "sent",
      amount: 8500,
      currency: "NGN",
      merchant: "Coffee Corner",
      merchantId: "M-00123",
      status: "pending",
      date: "2025-03-22",
      time: "13:45",
      description: "Daily beverage purchase",
      reference: "ORD-987652",
      verificationStatus: "pending",
      receiptId: "RCP-2025-003",
    },
    {
      id: "TXN-2025-004",
      type: "sent",
      amount: 120000,
      currency: "NGN",
      merchant: "Professional Services Co.",
      merchantId: "M-00890",
      status: "completed",
      date: "2025-03-20",
      time: "09:20",
      description: "Consulting services payment",
      reference: "INV-2025-001",
      verificationStatus: "verified",
      receiptId: "RCP-2025-004",
    },
    {
      id: "TXN-2025-005",
      type: "sent",
      amount: 3200,
      currency: "NGN",
      merchant: "Mobile Recharge Plus",
      merchantId: "M-00456",
      status: "completed",
      date: "2025-03-19",
      time: "16:50",
      description: "Mobile airtime purchase",
      reference: "RCP-MTN-001",
      verificationStatus: "verified",
      receiptId: "RCP-2025-005",
    },
  ]

  const filteredTransactions = mockTransactions.filter((txn) => {
    const matchesSearch =
      txn.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.reference.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || txn.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-emerald-500" />
      case "pending":
        return <Clock className="h-5 w-5 text-amber-500" />
      case "failed":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed"
      case "pending":
        return "Pending"
      case "failed":
        return "Failed"
      default:
        return status
    }
  }

  const selectedTxn = mockTransactions.find((t) => t.id === selectedTransaction)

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
            <h1 className="text-xl font-bold text-foreground">Transaction History</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Your Transactions</h1>
            <p className="text-muted-foreground text-lg">View all your verified transactions with detailed receipts and audit trails</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Transactions List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Search and Filter */}
              <Card className="premium-card">
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-center space-x-2 bg-background rounded-lg px-4 py-2 border border-border">
                    <Search className="h-5 w-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by merchant, transaction ID, or reference..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                    <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    {["all", "completed", "pending", "failed"].map((status) => (
                      <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                          filterStatus === status
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Transactions */}
              <div className="space-y-3">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((txn) => (
                    <Card
                      key={txn.id}
                      className={`premium-card cursor-pointer transition-all hover:border-primary/50 ${
                        selectedTransaction === txn.id ? "border-primary bg-primary/5" : ""
                      }`}
                      onClick={() => setSelectedTransaction(txn.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div
                              className={`p-3 rounded-full ${
                                txn.type === "sent"
                                  ? "bg-red-100 text-red-600"
                                  : "bg-emerald-100 text-emerald-600"
                              }`}
                            >
                              {txn.type === "sent" ? (
                                <ArrowUpRight className="h-5 w-5" />
                              ) : (
                                <ArrowDownLeft className="h-5 w-5" />
                              )}
                            </div>

                            <div className="flex-1">
                              <p className="font-semibold text-foreground">{txn.merchant}</p>
                              <p className="text-xs text-muted-foreground">
                                {txn.date} at {txn.time} • {txn.id}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className={`font-bold text-lg ${txn.type === "sent" ? "text-red-600" : "text-emerald-600"}`}>
                              {txn.type === "sent" ? "-" : "+"}
                              {txn.amount.toLocaleString()} {txn.currency}
                            </p>
                            <div className="flex items-center justify-end space-x-1 mt-1">
                              {getStatusIcon(txn.status)}
                              <span className="text-xs text-muted-foreground">{getStatusLabel(txn.status)}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="premium-card text-center py-12">
                    <CardContent>
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No transactions found</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Transaction Details & Receipt */}
            <div className="lg:col-span-1">
              {selectedTxn ? (
                <div className="space-y-4 sticky top-24">
                  {/* Receipt Card */}
                  <Card className="premium-card border-2 border-emerald-500/30 bg-emerald-50/30">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Transaction Receipt</CardTitle>
                        {getStatusIcon(selectedTxn.status)}
                      </div>
                      <CardDescription>{selectedTxn.receiptId}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      {/* Receipt Details */}
                      <div className="space-y-4">
                        <div className="pb-4 border-b border-border">
                          <p className="text-xs text-muted-foreground mb-1">Transaction Amount</p>
                          <p className={`text-3xl font-bold ${selectedTxn.type === "sent" ? "text-red-600" : "text-emerald-600"}`}>
                            {selectedTxn.type === "sent" ? "-" : "+"}
                            {selectedTxn.amount.toLocaleString()}
                            <span className="text-lg ml-2">{selectedTxn.currency}</span>
                          </p>
                        </div>

                        <div className="space-y-3 text-sm">
                          <div>
                            <p className="text-muted-foreground text-xs mb-1">Merchant</p>
                            <p className="font-semibold text-foreground">{selectedTxn.merchant}</p>
                            <p className="text-xs text-muted-foreground">{selectedTxn.merchantId}</p>
                          </div>

                          <div>
                            <p className="text-muted-foreground text-xs mb-1">Reference</p>
                            <p className="font-mono text-foreground">{selectedTxn.reference}</p>
                          </div>

                          <div>
                            <p className="text-muted-foreground text-xs mb-1">Date & Time</p>
                            <p className="text-foreground">
                              {selectedTxn.date} at {selectedTxn.time}
                            </p>
                          </div>

                          <div>
                            <p className="text-muted-foreground text-xs mb-1">Status</p>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(selectedTxn.status)}
                              <span className="font-medium">{getStatusLabel(selectedTxn.status)}</span>
                            </div>
                          </div>

                          <div>
                            <p className="text-muted-foreground text-xs mb-1">Verification</p>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                              <span className="font-medium text-foreground">Verified Merchant</span>
                            </div>
                          </div>

                          <div>
                            <p className="text-muted-foreground text-xs mb-1">Description</p>
                            <p className="text-foreground">{selectedTxn.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2 pt-4 border-t border-border">
                        <Button className="w-full btn-primary hover-lift" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download Receipt
                        </Button>
                        <Button variant="outline" className="w-full hover-lift" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Full Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Audit Trail */}
                  <Card className="premium-card">
                    <CardHeader>
                      <CardTitle className="text-base">Audit Trail</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { time: selectedTxn.time, action: "Transaction initiated", status: "completed" },
                        { time: "14:32", action: "Merchant verified", status: "completed" },
                        { time: "14:32", action: "Payment processed", status: "completed" },
                        { time: "14:32", action: "Receipt generated", status: "completed" },
                      ].map((entry, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{entry.action}</p>
                            <p className="text-xs text-muted-foreground">{entry.time}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card className="premium-card h-full flex items-center justify-center">
                  <CardContent className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select a transaction to view details</p>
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
