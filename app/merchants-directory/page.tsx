"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Search,
  MapPin,
  Star,
  CheckCircle,
  Filter,
  ArrowLeft,
  Users,
  TrendingUp,
  Shield,
  Clock,
  Eye,
} from "lucide-react"
import { useState } from "react"

export default function MerchantsDirectory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const merchants = [
    {
      id: 1,
      name: "TechHub Store",
      category: "Electronics",
      location: "Lagos Island",
      rating: 4.8,
      reviews: 342,
      verified: true,
      verificationBadge: "Gold Verified",
      description: "Premium electronics and gadgets store",
      transactions: 1250,
      responseTime: "< 2 minutes",
      verifiedDate: "Jan 2025",
    },
    {
      id: 2,
      name: "Digital Solutions Ltd",
      category: "Services",
      location: "Victoria Island",
      rating: 4.9,
      reviews: 528,
      verified: true,
      verificationBadge: "Platinum Verified",
      description: "IT consulting and software development",
      transactions: 2100,
      responseTime: "< 1 hour",
      verifiedDate: "Dec 2024",
    },
    {
      id: 3,
      name: "Coffee Corner",
      category: "F&B",
      location: "Lekki Phase 1",
      rating: 4.7,
      reviews: 289,
      verified: true,
      verificationBadge: "Gold Verified",
      description: "Specialty coffee and pastries",
      transactions: 856,
      responseTime: "< 5 minutes",
      verifiedDate: "Feb 2025",
    },
    {
      id: 4,
      name: "Professional Services Co.",
      category: "Consulting",
      location: "Ikoyi",
      rating: 4.9,
      reviews: 412,
      verified: true,
      verificationBadge: "Platinum Verified",
      description: "Business consulting and strategy",
      transactions: 654,
      responseTime: "< 30 minutes",
      verifiedDate: "Jan 2025",
    },
    {
      id: 5,
      name: "Mobile Recharge Plus",
      category: "Telecom",
      location: "Multiple Locations",
      rating: 4.6,
      reviews: 1203,
      verified: true,
      verificationBadge: "Gold Verified",
      description: "Airtime, data, and utility payments",
      transactions: 5420,
      responseTime: "Instant",
      verifiedDate: "Nov 2024",
    },
    {
      id: 6,
      name: "Fashion Forward",
      category: "Retail",
      location: "Mainland Mall",
      rating: 4.8,
      reviews: 567,
      verified: true,
      verificationBadge: "Gold Verified",
      description: "Latest clothing and accessories",
      transactions: 1456,
      responseTime: "< 1 hour",
      verifiedDate: "Dec 2024",
    },
  ]

  const categories = ["all", "Electronics", "Services", "F&B", "Consulting", "Telecom", "Retail"]

  const filteredMerchants = merchants.filter((merchant) => {
    const matchesSearch = merchant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      merchant.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      merchant.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "all" || merchant.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const getVerificationColor = (badge: string) => {
    if (badge.includes("Platinum")) return "from-purple-400 to-purple-600"
    return "from-amber-400 to-amber-600"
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
            <h1 className="text-xl font-bold text-foreground">Trusted Merchants</h1>
            <div className="w-32"></div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">PayVeri Verified Merchants</h1>
            <p className="text-muted-foreground text-lg">
              Browse {merchants.length}+ trusted merchants. All verified with complete business credentials.
            </p>
          </div>

          {/* Search and Filter */}
          <Card className="premium-card mb-8">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center space-x-2 bg-background rounded-lg px-4 py-2 border border-border">
                <Search className="h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search merchants by name, location, or service..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>

              <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Merchants Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMerchants.length > 0 ? (
              filteredMerchants.map((merchant) => (
                <Card
                  key={merchant.id}
                  className="premium-card hover-lift border-2 hover:border-primary/50 transition-all flex flex-col"
                >
                  {/* Header with Badge */}
                  <div className="h-32 bg-gradient-to-br from-muted to-background p-4 border-b border-border flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-foreground text-lg">{merchant.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center mt-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        {merchant.location}
                      </p>
                    </div>
                    <div
                      className={`px-3 py-1 bg-gradient-to-r ${getVerificationColor(
                        merchant.verificationBadge,
                      )} text-white rounded-full text-xs font-bold flex items-center whitespace-nowrap`}
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {merchant.verificationBadge}
                    </div>
                  </div>

                  <CardContent className="p-4 flex-1 space-y-4">
                    {/* Rating */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(merchant.rating)
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-bold text-foreground">{merchant.rating}</span>
                        <span className="text-sm text-muted-foreground">({merchant.reviews})</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground">{merchant.description}</p>

                    {/* Merchant Stats */}
                    <div className="space-y-2 p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <TrendingUp className="h-4 w-4" />
                          <span>Transactions</span>
                        </div>
                        <span className="font-semibold text-foreground">{merchant.transactions.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>Response</span>
                        </div>
                        <span className="font-semibold text-foreground">{merchant.responseTime}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <Shield className="h-4 w-4" />
                          <span>Verified</span>
                        </div>
                        <span className="font-semibold text-emerald-600">{merchant.verifiedDate}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1 btn-primary hover-lift">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 hover-lift">
                        <Users className="h-4 w-4 mr-2" />
                        Reviews
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No merchants found</p>
              </div>
            )}
          </div>

          {/* Stats Footer */}
          <Card className="premium-card mt-12 bg-emerald-50/30 border-emerald-200/30">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                <div>
                  <p className="text-3xl font-bold text-emerald-600 mb-2">{merchants.length}+</p>
                  <p className="text-muted-foreground">Verified Merchants</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-emerald-600 mb-2">100%</p>
                  <p className="text-muted-foreground">KYB Verified</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-emerald-600 mb-2">
                    {merchants.reduce((sum, m) => sum + m.transactions, 0).toLocaleString()}
                  </p>
                  <p className="text-muted-foreground">Total Transactions</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-emerald-600 mb-2">
                    {(merchants.reduce((sum, m) => sum + m.rating, 0) / merchants.length).toFixed(1)}
                  </p>
                  <p className="text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
