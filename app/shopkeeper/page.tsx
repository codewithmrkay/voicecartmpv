"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Store, ArrowLeft, QrCode, Plus, Settings, BarChart3, Users, Bell } from "lucide-react"
import Link from "next/link"

interface StoreStats {
  totalCustomers: number
  dailyVisitors: number
  activeOffers: number
  revenue: number
}

const DUMMY_STATS: StoreStats = {
  totalCustomers: 1247,
  dailyVisitors: 89,
  activeOffers: 5,
  revenue: 45680,
}

export default function ShopkeeperPage() {
  const [stats] = useState<StoreStats>(DUMMY_STATS)

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-3xl font-bold gradient-text">Shopkeeper Dashboard</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              SuperMart Express
            </Badge>
            <Link href="/shopkeeper/analytics">
              <Button variant="outline" className="glow-effect bg-transparent">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Customers</p>
                  <p className="text-2xl font-bold text-primary glow-text">{stats.totalCustomers.toLocaleString()}</p>
                </div>
                <Users className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Visitors</p>
                  <p className="text-2xl font-bold text-primary glow-text">{stats.dailyVisitors}</p>
                </div>
                <Store className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Offers</p>
                  <p className="text-2xl font-bold text-primary glow-text">{stats.activeOffers}</p>
                </div>
                <Bell className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-primary glow-text">₹{stats.revenue.toLocaleString()}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-primary/60" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card glow-effect hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-primary glow-text" />
                  <span>Store Management</span>
                </CardTitle>
                <CardDescription>Manage your store layout, offers, and customer experience</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <Link href="/shopkeeper/store-layout">
                  <Card className="glass-card hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <QrCode className="h-12 w-12 text-primary mx-auto mb-4 glow-text" />
                      <h3 className="font-semibold mb-2">Store Layout</h3>
                      <p className="text-sm text-muted-foreground">Upload layout & generate QR codes</p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/shopkeeper/offers">
                  <Card className="glass-card hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <Bell className="h-12 w-12 text-primary mx-auto mb-4 glow-text" />
                      <h3 className="font-semibold mb-2">Manage Offers</h3>
                      <p className="text-sm text-muted-foreground">Create & manage promotions</p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/shopkeeper/analytics">
                  <Card className="glass-card hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4 glow-text" />
                      <h3 className="font-semibold mb-2">Analytics</h3>
                      <p className="text-sm text-muted-foreground">View detailed insights</p>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/shopkeeper/customers">
                  <Card className="glass-card hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-primary mx-auto mb-4 glow-text" />
                      <h3 className="font-semibold mb-2">Customer Insights</h3>
                      <p className="text-sm text-muted-foreground">Understand your customers</p>
                    </CardContent>
                  </Card>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="glass-card hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates from your store</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 p-3 glass-button rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full glow-effect"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New customer registered</p>
                    <p className="text-xs text-muted-foreground">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 glass-button rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full glow-effect"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Diwali offer claimed 15 times</p>
                    <p className="text-xs text-muted-foreground">1 hour ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 glass-button rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full glow-effect"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Store layout QR scanned 45 times</p>
                    <p className="text-xs text-muted-foreground">3 hours ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="glass-card glow-effect hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle>Today's Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Peak Hour</span>
                  <Badge variant="secondary" className="glass-button">
                    2-4 PM
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Top Category</span>
                  <Badge variant="secondary" className="glass-button">
                    Grains
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">QR Scans</span>
                  <Badge variant="secondary" className="glass-button">
                    127
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Voice Lists</span>
                  <Badge variant="secondary" className="glass-button">
                    43
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Active Offers */}
            <Card className="glass-card hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Active Offers</span>
                  <Link href="/shopkeeper/offers">
                    <Button size="sm" variant="outline" className="glass-button bg-transparent">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 glass-card border-primary/30 rounded-lg glow-effect">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm">Diwali Special</h4>
                    <Badge variant="secondary" className="text-xs glass-button">
                      30% OFF
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Household items</p>
                  <p className="text-xs text-muted-foreground">Ends in 4 days</p>
                </div>
                <div className="p-3 glass-card border-primary/30 rounded-lg glow-effect">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm">Navratri Grains</h4>
                    <Badge variant="secondary" className="text-xs glass-button">
                      25% OFF
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Dal & Rice</p>
                  <p className="text-xs text-muted-foreground">Ends in 2 days</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass-card hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/shopkeeper/offers">
                  <Button variant="outline" className="w-full justify-start glass-button bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Offer
                  </Button>
                </Link>
                <Link href="/shopkeeper/store-layout">
                  <Button variant="outline" className="w-full justify-start glass-button bg-transparent">
                    <QrCode className="h-4 w-4 mr-2" />
                    Generate QR Code
                  </Button>
                </Link>
                <Link href="/shopkeeper/analytics">
                  <Button variant="outline" className="w-full justify-start glass-button bg-transparent">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Reports
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
