"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, ArrowLeft, Gift, Clock, Store, Percent } from "lucide-react"
import Link from "next/link"

const DUMMY_NOTIFICATIONS = [
  {
    id: "1",
    title: "Diwali Special - Household Items",
    description: "Get amazing discounts on all household essentials for Diwali cleaning",
    discount: "30% OFF",
    category: "Household",
    shopName: "SuperMart Express",
    expiresIn: "4 days",
    isActive: true,
    festival: "Diwali",
  },
  {
    id: "2",
    title: "Navratri Grains & Dal Offer",
    description: "Special prices on premium grains and dal for Navratri fasting",
    discount: "25% OFF",
    category: "Grains",
    shopName: "Fresh Bazaar",
    expiresIn: "2 days",
    isActive: true,
    festival: "Navratri",
  },
  {
    id: "3",
    title: "Weekend Dairy Sale",
    description: "Fresh dairy products at unbeatable prices this weekend",
    discount: "20% OFF",
    category: "Dairy",
    shopName: "Milk & More",
    expiresIn: "1 day",
    isActive: true,
  },
  {
    id: "4",
    title: "Fresh Fruits Flash Sale",
    description: "Limited time offer on seasonal fresh fruits",
    discount: "15% OFF",
    category: "Fruits",
    shopName: "Fruit Paradise",
    expiresIn: "6 hours",
    isActive: true,
  },
  {
    id: "5",
    title: "Karva Chauth Special",
    description: "Traditional sweets and gifts for Karva Chauth celebration",
    discount: "40% OFF",
    category: "Sweets",
    shopName: "Sweet Delights",
    expiresIn: "Expired",
    isActive: false,
    festival: "Karva Chauth",
  },
]

export default function NotificationsPage() {
  const [filter, setFilter] = useState("active")

  const filteredNotifications = DUMMY_NOTIFICATIONS.filter((notification) => {
    if (filter === "active") return notification.isActive
    if (filter === "expired") return !notification.isActive
    return true
  })

  const getUrgencyColor = (expiresIn) => {
    if (expiresIn === "Expired") return "destructive"
    if (expiresIn.includes("hour") || expiresIn === "1 day") return "destructive"
    if (expiresIn.includes("2 days") || expiresIn.includes("3 days")) return "secondary"
    return "secondary"
  }

  const getDiscountColor = (discount) => {
    const percentage = Number.parseInt(discount.replace("% OFF", ""))
    if (percentage >= 30) return "text-green-400"
    if (percentage >= 20) return "text-yellow-400"
    return "text-blue-400"
  }

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link href="/customer">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text">Offers & Notifications</h1>
          </div>
          <Badge variant="secondary" className="text-sm sm:text-lg px-2 sm:px-3 py-1 self-start sm:self-center">
            {filteredNotifications.length} offers
          </Badge>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
          <Button
            variant={filter === "active" ? "default" : "outline"}
            onClick={() => setFilter("active")}
            className={`text-sm ${filter === "active" ? "glow-effect" : "bg-transparent"}`}
          >
            <Bell className="h-4 w-4 mr-1 sm:mr-2" />
            Active ({DUMMY_NOTIFICATIONS.filter((n) => n.isActive).length})
          </Button>
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className={`text-sm ${filter === "all" ? "glow-effect" : "bg-transparent"}`}
          >
            All ({DUMMY_NOTIFICATIONS.length})
          </Button>
          <Button
            variant={filter === "expired" ? "default" : "outline"}
            onClick={() => setFilter("expired")}
            className={`text-sm ${filter === "expired" ? "glow-effect" : "bg-transparent"}`}
          >
            Expired ({DUMMY_NOTIFICATIONS.filter((n) => !n.isActive).length})
          </Button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3 sm:space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card className="bg-card/50 border-primary/20">
              <CardContent className="py-8 sm:py-12">
                <div className="text-center">
                  <Bell className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold mb-2">No Offers Available</h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Check back later for new deals and offers
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card
                key={notification.id}
                className={`border-primary/20 transition-all duration-300 hover:border-primary/40 ${
                  notification.isActive ? "bg-card/50 glow-effect" : "bg-card/20 opacity-75"
                }`}
              >
                <CardHeader className="pb-3 sm:pb-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between space-y-2 sm:space-y-0">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {notification.festival && (
                          <Badge variant="outline" className="text-xs">
                            <Gift className="h-3 w-3 mr-1" />
                            {notification.festival}
                          </Badge>
                        )}
                        <Badge variant="secondary" className="text-xs">
                          {notification.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg sm:text-xl">{notification.title}</CardTitle>
                      <CardDescription className="text-sm sm:text-base mt-1">
                        {notification.description}
                      </CardDescription>
                    </div>
                    <div className="text-right sm:ml-4">
                      <div className={`text-xl sm:text-2xl font-bold ${getDiscountColor(notification.discount)}`}>
                        {notification.discount}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                    <div className="flex items-center space-x-1 sm:space-x-4">
                      <div className="flex items-center space-x-1">
                        <Store className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{notification.shopName}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <Badge variant={getUrgencyColor(notification.expiresIn)} className="text-xs">
                        {notification.expiresIn === "Expired" ? "Expired" : `Ends in ${notification.expiresIn}`}
                      </Badge>
                    </div>
                  </div>

                  {notification.isActive && (
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-4">
                      <Button className="flex-1 glow-effect">
                        <Percent className="h-4 w-4 mr-2" />
                        Claim Offer
                      </Button>
                      <Button variant="outline" className="bg-transparent">
                        <Store className="h-4 w-4 mr-2" />
                        Visit Store
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Festival Highlights */}
        {filter === "active" && (
          <Card className="bg-card/50 border-primary/20 glow-effect mt-6 sm:mt-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                <Gift className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <span>Festival Specials</span>
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Don't miss these limited-time festival offers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {DUMMY_NOTIFICATIONS.filter((n) => n.festival && n.isActive).map((notification) => (
                  <div key={notification.id} className="p-3 sm:p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {notification.festival}
                      </Badge>
                      <span className="text-base sm:text-lg font-bold text-primary">{notification.discount}</span>
                    </div>
                    <h4 className="font-semibold text-sm sm:text-base">{notification.category} Items</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{notification.shopName}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
