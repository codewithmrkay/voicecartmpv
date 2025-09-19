"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { QrCode, ArrowLeft, MapPin, Navigation, Search, Clock } from "lucide-react"
import Link from "next/link"

const STORE_LAYOUT = [
  {
    id: "grains",
    name: "Grains & Cereals",
    aisle: "A1-A3",
    items: ["Rice", "Wheat", "Dal", "Oats", "Quinoa"],
    coordinates: { x: 20, y: 30 },
  },
  {
    id: "dairy",
    name: "Dairy Products",
    aisle: "B1-B2",
    items: ["Milk", "Cheese", "Yogurt", "Butter"],
    coordinates: { x: 60, y: 30 },
  },
  {
    id: "vegetables",
    name: "Fresh Vegetables",
    aisle: "C1-C4",
    items: ["Onions", "Potatoes", "Tomatoes", "Leafy Greens"],
    coordinates: { x: 20, y: 70 },
  },
  {
    id: "fruits",
    name: "Fresh Fruits",
    aisle: "D1-D3",
    items: ["Apples", "Bananas", "Oranges", "Seasonal Fruits"],
    coordinates: { x: 60, y: 70 },
  },
  {
    id: "household",
    name: "Household Items",
    aisle: "E1-E2",
    items: ["Detergent", "Soap", "Cleaning Supplies"],
    coordinates: { x: 40, y: 50 },
  },
]

export default function StoreNavigationPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSection, setSelectedSection] = useState(null)
  const [isNavigating, setIsNavigating] = useState(false)

  const filteredSections = STORE_LAYOUT.filter(
    (section) =>
      section.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.items.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleNavigate = (section) => {
    setSelectedSection(section)
    setIsNavigating(true)
    // Simulate navigation time
    setTimeout(() => {
      setIsNavigating(false)
    }, 3000)
  }

  const simulateQRScan = () => {
    // Simulate scanning store layout QR code
    alert("Store layout QR scanned! Navigation system activated.")
  }

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link href="/customer">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text">Store Navigation</h1>
          </div>
          <Button onClick={simulateQRScan} className="glow-effect text-sm">
            <QrCode className="h-4 w-4 mr-1 sm:mr-2" />
            Scan Store QR
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Store Map */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Card className="bg-card/50 border-primary/20 glow-effect">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <span>Store Layout</span>
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Interactive store map with aisle locations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[4/3] bg-muted/20 rounded-lg border-2 border-dashed border-border/40 overflow-hidden">
                  {/* Store Map Background */}
                  <div className="absolute inset-0 p-2 sm:p-4">
                    {/* Entrance */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-primary/20 px-2 sm:px-4 py-1 sm:py-2 rounded-lg border border-primary/40">
                      <span className="text-xs sm:text-sm font-medium">Entrance</span>
                    </div>

                    {/* Store Sections */}
                    {STORE_LAYOUT.map((section) => (
                      <div
                        key={section.id}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
                          selectedSection?.id === section.id ? "scale-110 z-10" : "hover:scale-105"
                        }`}
                        style={{
                          left: `${section.coordinates.x}%`,
                          top: `${section.coordinates.y}%`,
                        }}
                        onClick={() => handleNavigate(section)}
                      >
                        <div
                          className={`p-2 sm:p-3 rounded-lg border-2 text-center min-w-[80px] sm:min-w-[120px] ${
                            selectedSection?.id === section.id
                              ? "bg-primary/30 border-primary glow-effect"
                              : "bg-card/60 border-primary/20 hover:border-primary/40"
                          }`}
                        >
                          <p className="text-xs sm:text-sm font-medium">{section.name}</p>
                          <p className="text-xs text-muted-foreground">{section.aisle}</p>
                        </div>
                      </div>
                    ))}

                    {isNavigating && selectedSection && (
                      <div className="absolute inset-0 pointer-events-none">
                        <svg className="w-full h-full">
                          <defs>
                            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="rgb(164, 93, 186)" stopOpacity="0.8" />
                              <stop offset="50%" stopColor="rgb(91, 46, 145)" stopOpacity="1" />
                              <stop offset="100%" stopColor="rgb(164, 93, 186)" stopOpacity="0.8" />
                            </linearGradient>
                            <marker id="arrowhead" markerWidth="12" markerHeight="8" refX="10" refY="4" orient="auto">
                              <polygon points="0 0, 12 4, 0 8" fill="url(#pathGradient)" className="animate-pulse" />
                            </marker>
                          </defs>
                          {/* Main curved path */}
                          <path
                            d={`M 50% 90% Q 35% 60% ${selectedSection.coordinates.x}% ${selectedSection.coordinates.y}%`}
                            stroke="url(#pathGradient)"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray="15,8"
                            markerEnd="url(#arrowhead)"
                            className="animate-pulse"
                            style={{
                              filter: "drop-shadow(0 0 8px rgba(164, 93, 186, 0.6))",
                              animation: "dash 2s linear infinite",
                            }}
                          />
                          {/* Pulsing dots along the path */}
                          <circle
                            cx="50%"
                            cy="90%"
                            r="6"
                            fill="rgb(164, 93, 186)"
                            className="animate-ping"
                            opacity="0.8"
                          />
                          <circle
                            cx={`${selectedSection.coordinates.x}%`}
                            cy={`${selectedSection.coordinates.y}%`}
                            r="8"
                            fill="rgb(164, 93, 186)"
                            className="animate-pulse"
                          />
                        </svg>
                        <style jsx>{`
                          @keyframes dash {
                            to {
                              stroke-dashoffset: -23;
                            }
                          }
                        `}</style>
                      </div>
                    )}
                  </div>
                </div>

                {isNavigating && selectedSection && (
                  <div className="mt-4 p-3 sm:p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Navigation className="h-4 w-4 sm:h-5 sm:w-5 text-primary animate-pulse" />
                      <span className="font-medium text-sm sm:text-base">Navigating to {selectedSection.name}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                      Follow the highlighted path to reach aisle {selectedSection.aisle}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Search & Sections */}
          <div className="space-y-4 sm:space-y-6">
            {/* Search */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                  <Search className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <span>Find Items</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Search for products or sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mb-4 text-sm sm:text-base"
                />

                <div className="space-y-2">
                  {filteredSections.map((section) => (
                    <div
                      key={section.id}
                      className={`p-2 sm:p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedSection?.id === section.id
                          ? "bg-primary/20 border-primary/40"
                          : "bg-card/30 border-border/20 hover:border-primary/40"
                      }`}
                      onClick={() => handleNavigate(section)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm sm:text-base">{section.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">Aisle {section.aisle}</p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {section.items.length} items
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {section.items.slice(0, 3).map((item, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                        {section.items.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{section.items.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Navigation */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <span>Quick Access</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent text-sm"
                  onClick={() => handleNavigate(STORE_LAYOUT[0])}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Grains & Cereals
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent text-sm"
                  onClick={() => handleNavigate(STORE_LAYOUT[2])}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Fresh Vegetables
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent text-sm"
                  onClick={() => handleNavigate(STORE_LAYOUT[1])}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Dairy Products
                </Button>
              </CardContent>
            </Card>

            {/* Selected Section Details */}
            {selectedSection && (
              <Card className="bg-card/50 border-primary/20 glow-effect">
                <CardHeader className="pb-3 sm:pb-6">
                  <CardTitle className="text-lg sm:text-xl">{selectedSection.name}</CardTitle>
                  <CardDescription className="text-sm sm:text-base">Aisle {selectedSection.aisle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Available Items:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSection.items.map((item, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
