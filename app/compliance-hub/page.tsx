"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowLeft,
  CheckCircle,
  FileText,
  Shield,
  TrendingUp,
  Eye,
  Download,
  Clock,
  AlertCircle,
  Lock,
  BarChart3,
  Code2,
} from "lucide-react"

export default function ComplianceHub() {
  const auditTrail = [
    {
      date: "2025-03-22",
      time: "14:32",
      action: "KYC Verification Completed",
      status: "completed",
      details: "Identity verified successfully with government ID",
    },
    {
      date: "2025-03-22",
      time: "14:28",
      action: "Email Verification",
      status: "completed",
      details: "Email amara@email.com verified",
    },
    {
      date: "2025-03-22",
      time: "14:25",
      action: "Account Created",
      status: "completed",
      details: "New PayVeri account initialized",
    },
    {
      date: "2025-03-21",
      time: "10:15",
      action: "Transaction Verified",
      status: "completed",
      details: "Merchant Digital Solutions Ltd verified",
    },
    {
      date: "2025-03-20",
      time: "09:20",
      action: "Phone Number Verified",
      status: "completed",
      details: "Phone +234 *** *** 5829 confirmed",
    },
  ]

  const complianceDocuments = [
    {
      title: "Terms of Service",
      description: "PayVeri's complete terms and conditions",
      date: "Updated Mar 2025",
      icon: FileText,
    },
    {
      title: "Privacy Policy",
      description: "How we handle and protect your data",
      date: "Updated Mar 2025",
      icon: Shield,
    },
    {
      title: "Verification Standards",
      description: "Our KYC/KYB verification process documentation",
      date: "Updated Feb 2025",
      icon: CheckCircle,
    },
    {
      title: "Data Processing Agreement",
      description: "GDPR and data processing standards",
      date: "Updated Jan 2025",
      icon: Code2,
    },
  ]

  const complianceMetrics = [
    {
      label: "User Verification Rate",
      value: "100%",
      description: "All active users verified",
      trend: "up",
    },
    {
      label: "Merchant Compliance",
      value: "100%",
      description: "All merchants KYB verified",
      trend: "up",
    },
    {
      label: "Transaction Monitoring",
      value: "Real-time",
      description: "24/7 fraud detection active",
      trend: "up",
    },
    {
      label: "Dispute Resolution",
      value: "98%",
      description: "Fair resolution rate",
      trend: "up",
    },
  ]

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
            <h1 className="text-xl font-bold text-foreground">Compliance Hub</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Compliance & Audit Center</h1>
            <p className="text-muted-foreground text-lg">
              Complete transparency into your account verification, transactions, and compliance status. All records are immutable and auditable.
            </p>
          </div>

          {/* Compliance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {complianceMetrics.map((metric, idx) => (
              <Card key={idx} className="premium-card hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm mb-2">{metric.label}</p>
                      <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                      <p className="text-xs text-muted-foreground mt-2">{metric.description}</p>
                    </div>
                    <TrendingUp className="h-6 w-6 text-emerald-500" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Audit Trail */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="premium-card">
                <CardHeader>
                  <CardTitle className="text-2xl">Audit Trail</CardTitle>
                  <CardDescription>Complete history of all account actions and verifications</CardDescription>
                </CardHeader>

                <CardContent className="space-y-0">
                  {auditTrail.map((entry, idx) => (
                    <div
                      key={idx}
                      className="flex items-start space-x-4 p-4 border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
                    >
                      {/* Timeline */}
                      <div className="flex flex-col items-center mt-1">
                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                        {idx !== auditTrail.length - 1 && (
                          <div className="w-0.5 h-12 bg-border my-2"></div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold text-foreground">{entry.action}</p>
                            <p className="text-sm text-muted-foreground mt-1">{entry.details}</p>
                          </div>
                          <div className="text-right text-xs text-muted-foreground">
                            <p>{entry.date}</p>
                            <p>{entry.time}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Compliance Documents */}
            <div className="lg:col-span-1 space-y-4">
              <Card className="premium-card">
                <CardHeader>
                  <CardTitle className="text-lg">Compliance Documents</CardTitle>
                  <CardDescription>Official policies and standards</CardDescription>
                </CardHeader>

                <CardContent className="space-y-3">
                  {complianceDocuments.map((doc, idx) => {
                    const IconComponent = doc.icon
                    return (
                      <div
                        key={idx}
                        className="p-3 border border-border rounded-lg hover:bg-muted/30 transition-colors cursor-pointer hover-lift"
                      >
                        <div className="flex items-start space-x-3">
                          <IconComponent className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground text-sm">{doc.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{doc.description}</p>
                            <p className="text-xs text-muted-foreground mt-2">{doc.date}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Security Info */}
              <Card className="premium-card bg-blue-50/30 border-blue-200/30">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Lock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground text-sm mb-2">Enterprise-Grade Security</p>
                      <p className="text-xs text-muted-foreground">
                        All data encrypted with AES-256. Compliance with GDPR, PCI-DSS, and ISO 27001 standards.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Verification Status Summary */}
          <Card className="premium-card mt-8 bg-emerald-50/30 border-emerald-200/30">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-2" />
                Account Verification Status
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "KYC Verified", status: "verified" },
                    { label: "Email Verified", status: "verified" },
                    { label: "Phone Verified", status: "verified" },
                    { label: "Bank Account", status: "pending" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      {item.status === "verified" ? (
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-amber-600" />
                      )}
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-emerald-200/50">
                  <p className="text-sm text-muted-foreground">
                    Your account is fully verified and compliant with all PayVeri requirements. All transactions are protected by our dispute resolution system.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Download Report */}
          <Card className="premium-card mt-8">
            <CardContent className="p-8">
              <div className="flex items-center justify-between flex-col md:flex-row gap-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Export Compliance Report</h3>
                  <p className="text-muted-foreground">
                    Download a comprehensive PDF report of your account compliance, verification status, and audit trail.
                  </p>
                </div>
                <Button className="btn-primary hover-lift flex items-center whitespace-nowrap">
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
