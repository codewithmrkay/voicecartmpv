"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Users, Search, Star, ShoppingCart, Mic } from "lucide-react"
import Link from "next/link"

interface Customer {
  id: string
  name: string
  email: string
  totalSpent: number
  visitCount: number
  lastVisit: string
  preferredMethod: "voice" | "manual"
  favoriteCategory: string
  satisfaction: number
}

const DUMMY_CUSTOMERS: Customer[] = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    totalSpent: 15680,
    visitCount: 24,
    lastVisit: "2024-10-19",
    preferredMethod: "voice",
    favoriteCategory: "Grains",
    satisfaction: 5,
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    totalSpent: 12340,
    visitCount: 18,
    lastVisit: "2024-10-18",
    preferredMethod: "voice",
    favoriteCategory: "Vegetables",
    satisfaction: 4,
  },
  {
    id: "3",
    name: "Anita Patel",
    email: "anita.patel@email.com",
    totalSpent: 9870,
    visitCount: 15,
    lastVisit: "2024-10-17",
    preferredMethod: "manual",
    favoriteCategory: "Dairy",
    satisfaction: 5,
  },
  {
    id: "4",
    name: "Vikram Singh",
    email: "vikram.singh@email.com",
    totalSpent: 8560,
    visitCount: 12,
    lastVisit: "2024-10-16",
    preferredMethod: "voice",
    favoriteCategory: "Household",
    satisfaction: 4,
  },
  {
    id: "5",
    name: "Meera Joshi",
    email: "meera.joshi@email.com",
    totalSpent: 7890,
    visitCount: 10,
    lastVisit: "2024-10-15",
    preferredMethod: "manual",
    favoriteCategory: "Fruits",
    satisfaction: 5,
  },
]

export default function CustomersPage() {
  const [customers] = useState<Customer[]>(DUMMY_CUSTOMERS)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getCustomerTier = (totalSpent: number) => {
    if (totalSpent >= 15000) return { tier: "Gold", color: "default" }
    if (totalSpent >= 10000) return { tier: "Silver", color: "secondary" }
    return { tier: "Bronze", color: "outline" }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-muted-foreground"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/shopkeeper">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-3xl font-bold gradient-text">Customer Insights</h1>
          </div>
          <Badge variant="secondary" className="text-lg px-3 py-1">
            {customers.length} customers
          </Badge>
        </div>

        {/* Customer Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card/50 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Customers</p>
                  <p className="text-2xl font-bold text-primary">{customers.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Voice Users</p>
                  <p className="text-2xl font-bold text-primary">
                    {customers.filter((c) => c.preferredMethod === "voice").length}
                  </p>
                </div>
                <Mic className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Satisfaction</p>
                  <p className="text-2xl font-bold text-primary">
                    {(customers.reduce((sum, c) => sum + c.satisfaction, 0) / customers.length).toFixed(1)}
                  </p>
                </div>
                <Star className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-primary">
                    ₹{customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
                  </p>
                </div>
                <ShoppingCart className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Customer List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search */}
            <Card className="bg-card/50 border-primary/20">
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search customers by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Customer Cards */}
            <div className="space-y-4">
              {filteredCustomers.map((customer) => (
                <Card
                  key={customer.id}
                  className={`bg-card/50 border-primary/20 hover:border-primary/40 transition-all cursor-pointer ${
                    selectedCustomer?.id === customer.id ? "glow-effect border-primary/60" : ""
                  }`}
                  onClick={() => setSelectedCustomer(customer)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                            {customer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg">{customer.name}</h3>
                          <p className="text-sm text-muted-foreground">{customer.email}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge
                              variant={
                                getCustomerTier(customer.totalSpent).color as "default" | "secondary" | "outline"
                              }
                              className="text-xs"
                            >
                              {getCustomerTier(customer.totalSpent).tier}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {customer.preferredMethod === "voice" ? "Voice User" : "Manual User"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">₹{customer.totalSpent.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">{customer.visitCount} visits</p>
                        <div className="flex items-center space-x-1 mt-1">{renderStars(customer.satisfaction)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Customer Details Sidebar */}
          <div className="space-y-6">
            {selectedCustomer ? (
              <>
                <Card className="bg-card/50 border-primary/20 glow-effect">
                  <CardHeader>
                    <CardTitle>Customer Details</CardTitle>
                    <CardDescription>{selectedCustomer.name}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <Avatar className="h-20 w-20 mx-auto mb-4">
                        <AvatarFallback className="bg-primary/20 text-primary font-semibold text-xl">
                          {selectedCustomer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="font-semibold text-lg">{selectedCustomer.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.email}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Customer Tier</span>
                        <Badge
                          variant={
                            getCustomerTier(selectedCustomer.totalSpent).color as "default" | "secondary" | "outline"
                          }
                        >
                          {getCustomerTier(selectedCustomer.totalSpent).tier}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Total Spent</span>
                        <span className="font-semibold">₹{selectedCustomer.totalSpent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Visit Count</span>
                        <span className="font-semibold">{selectedCustomer.visitCount}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Preferred Method</span>
                        <Badge variant="outline" className="text-xs">
                          {selectedCustomer.preferredMethod === "voice" ? "Voice" : "Manual"}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Favorite Category</span>
                        <Badge variant="secondary" className="text-xs">
                          {selectedCustomer.favoriteCategory}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Last Visit</span>
                        <span className="text-sm">{selectedCustomer.lastVisit}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Satisfaction</span>
                        <div className="flex items-center space-x-1">{renderStars(selectedCustomer.satisfaction)}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 border-primary/20">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      Send Personalized Offer
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      View Purchase History
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      Contact Customer
                    </Button>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-card/50 border-primary/20">
                <CardContent className="py-12">
                  <div className="text-center">
                    <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Select a Customer</h3>
                    <p className="text-muted-foreground">Click on any customer to view detailed insights</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Customer Insights */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Customer Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium">Voice Adoption</p>
                  <p className="text-xs text-muted-foreground">
                    {Math.round(
                      (customers.filter((c) => c.preferredMethod === "voice").length / customers.length) * 100,
                    )}
                    % prefer voice input
                  </p>
                </div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium">Top Category</p>
                  <p className="text-xs text-muted-foreground">Grains & Cereals most popular among customers</p>
                </div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium">Loyalty Rate</p>
                  <p className="text-xs text-muted-foreground">Average 16 visits per customer</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
