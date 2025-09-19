"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, TrendingUp, TrendingDown, Users, ShoppingCart, Mic, QrCode, Calendar } from "lucide-react"
import Link from "next/link"

interface AnalyticsData {
  period: string
  totalVisitors: number
  voiceListsCreated: number
  qrScansCount: number
  averageSpent: number
  topCategories: { name: string; percentage: number; sales: number }[]
  peakHours: { hour: string; visitors: number }[]
  customerSatisfaction: number
}

const DUMMY_ANALYTICS: AnalyticsData = {
  period: "This Month",
  totalVisitors: 2847,
  voiceListsCreated: 1234,
  qrScansCount: 3456,
  averageSpent: 1250,
  topCategories: [
    { name: "Grains & Cereals", percentage: 35, sales: 156780 },
    { name: "Fresh Vegetables", percentage: 28, sales: 125340 },
    { name: "Dairy Products", percentage: 18, sales: 89560 },
    { name: "Household Items", percentage: 12, sales: 67890 },
    { name: "Fruits", percentage: 7, sales: 34560 },
  ],
  peakHours: [
    { hour: "9-10 AM", visitors: 145 },
    { hour: "2-3 PM", visitors: 189 },
    { hour: "6-7 PM", visitors: 234 },
    { hour: "8-9 PM", visitors: 198 },
  ],
  customerSatisfaction: 87,
}

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [analytics] = useState<AnalyticsData>(DUMMY_ANALYTICS)

  const getGrowthIndicator = (value: number, isPositive = true) => {
    return isPositive ? (
      <div className="flex items-center text-green-400 text-sm">
        <TrendingUp className="h-4 w-4 mr-1" />+{value}%
      </div>
    ) : (
      <div className="flex items-center text-red-400 text-sm">
        <TrendingDown className="h-4 w-4 mr-1" />-{value}%
      </div>
    )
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
            <h1 className="text-3xl font-bold gradient-text">Analytics Dashboard</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card/50 border-primary/20 glow-effect">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Users className="h-8 w-8 text-primary/60" />
                {getGrowthIndicator(12)}
              </div>
              <p className="text-2xl font-bold text-primary">{analytics.totalVisitors.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Visitors</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20 glow-effect">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Mic className="h-8 w-8 text-primary/60" />
                {getGrowthIndicator(18)}
              </div>
              <p className="text-2xl font-bold text-primary">{analytics.voiceListsCreated.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Voice Lists Created</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20 glow-effect">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <QrCode className="h-8 w-8 text-primary/60" />
                {getGrowthIndicator(25)}
              </div>
              <p className="text-2xl font-bold text-primary">{analytics.qrScansCount.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">QR Code Scans</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-primary/20 glow-effect">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <ShoppingCart className="h-8 w-8 text-primary/60" />
                {getGrowthIndicator(8)}
              </div>
              <p className="text-2xl font-bold text-primary">₹{analytics.averageSpent.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Average Spent</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Top Categories */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Top Selling Categories</CardTitle>
                <CardDescription>Performance by product category</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {analytics.topCategories.map((category, index) => (
                  <div key={category.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs">
                          #{index + 1}
                        </Badge>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{category.sales.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{category.percentage}% of sales</p>
                      </div>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Peak Hours */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Peak Shopping Hours</CardTitle>
                <CardDescription>Customer traffic throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.peakHours.map((hour, index) => (
                    <div key={hour.hour} className="flex items-center space-x-4">
                      <div className="w-20 text-sm font-medium">{hour.hour}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">{hour.visitors} visitors</span>
                          <Badge variant={index === 2 ? "default" : "secondary"} className="text-xs">
                            {index === 2 ? "Peak" : "Normal"}
                          </Badge>
                        </div>
                        <Progress value={(hour.visitors / 250) * 100} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Analytics */}
          <div className="space-y-6">
            {/* Customer Satisfaction */}
            <Card className="bg-card/50 border-primary/20 glow-effect">
              <CardHeader>
                <CardTitle>Customer Satisfaction</CardTitle>
                <CardDescription>Based on app usage and feedback</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-muted/20"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${analytics.customerSatisfaction * 2.51} 251`}
                      className="text-primary glow-text"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">{analytics.customerSatisfaction}%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Excellent rating from customers</p>
              </CardContent>
            </Card>

            {/* Voice vs Manual */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Shopping List Methods</CardTitle>
                <CardDescription>Voice vs manual input usage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Mic className="h-4 w-4 text-primary" />
                      <span className="text-sm">Voice Input</span>
                    </div>
                    <span className="font-semibold">68%</span>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm">Manual Input</span>
                    </div>
                    <span className="font-semibold">32%</span>
                  </div>
                  <Progress value={32} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Quick Insights */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Quick Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium">Most Popular Feature</p>
                  <p className="text-xs text-muted-foreground">Voice shopping lists (68% usage)</p>
                </div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium">Best Performing Offer</p>
                  <p className="text-xs text-muted-foreground">Diwali Special (30% claimed)</p>
                </div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium">Navigation Usage</p>
                  <p className="text-xs text-muted-foreground">QR navigation used by 45% customers</p>
                </div>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Export Reports</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Download PDF Report
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Export to Excel
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Email Summary
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
