"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { QrCode, Camera, ArrowLeft, Calendar, Info, Zap, AlertTriangle } from "lucide-react"
import Link from "next/link"

const DUMMY_PRODUCTS = {
  123456789: {
    name: "Basmati Rice Premium",
    brand: "India Gate",
    price: 180,
    expiryDate: "2025-12-15",
    nutrition: {
      calories: 345,
      protein: "7.1g",
      carbs: "78g",
      fat: "0.7g",
      fiber: "1.3g",
    },
    ingredients: ["Basmati Rice"],
    barcode: "123456789",
  },
  987654321: {
    name: "Whole Wheat Flour",
    brand: "Aashirvaad",
    price: 85,
    expiryDate: "2025-06-20",
    nutrition: {
      calories: 340,
      protein: "12g",
      carbs: "72g",
      fat: "1.5g",
      fiber: "12g",
    },
    ingredients: ["Whole Wheat"],
    barcode: "987654321",
  },
  456789123: {
    name: "Toor Dal",
    brand: "Tata Sampann",
    price: 145,
    expiryDate: "2025-08-10",
    nutrition: {
      calories: 343,
      protein: "22g",
      carbs: "57g",
      fat: "1.5g",
      fiber: "15g",
    },
    ingredients: ["Split Pigeon Peas"],
    barcode: "456789123",
  },
}

export default function QRScannerPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedProduct, setScannedProduct] = useState(null)
  const [cameraSupported, setCameraSupported] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    // Check if camera is supported
    setCameraSupported("mediaDevices" in navigator && "getUserMedia" in navigator.mediaDevices)
  }, [])

  const startScanning = async () => {
    if (!cameraSupported) return

    try {
      setIsScanning(true)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }

      // Simulate QR code detection after 3 seconds
      setTimeout(() => {
        simulateQRDetection()
        stopScanning()
      }, 3000)
    } catch (error) {
      console.error("Error accessing camera:", error)
      setIsScanning(false)
    }
  }

  const stopScanning = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject
      stream.getTracks().forEach((track) => track.stop())
      videoRef.current.srcObject = null
    }
    setIsScanning(false)
  }

  const simulateQRDetection = () => {
    // Simulate scanning a random product
    const productIds = Object.keys(DUMMY_PRODUCTS)
    const randomId = productIds[Math.floor(Math.random() * productIds.length)]
    setScannedProduct(DUMMY_PRODUCTS[randomId])
  }

  const simulateManualScan = (productId) => {
    setScannedProduct(DUMMY_PRODUCTS[productId])
  }

  const getDaysUntilExpiry = (expiryDate) => {
    const expiry = new Date(expiryDate)
    const today = new Date()
    const diffTime = expiry.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getExpiryStatus = (expiryDate) => {
    const days = getDaysUntilExpiry(expiryDate)
    if (days < 0) return { status: "expired", color: "destructive", text: "Expired" }
    if (days <= 7) return { status: "warning", color: "destructive", text: `${days} days left` }
    if (days <= 30) return { status: "caution", color: "secondary", text: `${days} days left` }
    return { status: "good", color: "secondary", text: `${days} days left` }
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
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text">QR Scanner</h1>
          </div>
          <Link href="/customer/store-navigation">
            <Button variant="outline" className="glow-effect bg-transparent text-sm">
              Store Navigation
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Scanner Section */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="bg-card/50 border-primary/20 glow-effect">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                  <QrCode className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <span>Product Scanner</span>
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Scan product QR codes for detailed information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                {/* Camera View */}
                <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                  {isScanning ? (
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <Camera className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground text-sm sm:text-base">Camera view will appear here</p>
                      </div>
                    </div>
                  )}

                  {/* Scanning overlay */}
                  {isScanning && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 sm:w-48 sm:h-48 border-2 border-primary rounded-lg animate-pulse">
                        <div className="absolute top-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-t-4 border-l-4 border-primary"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-t-4 border-r-4 border-primary"></div>
                        <div className="absolute bottom-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-b-4 border-l-4 border-primary"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-b-4 border-r-4 border-primary"></div>
                      </div>
                    </div>
                  )}
                </div>

                <canvas ref={canvasRef} className="hidden" />

                {/* Scanner Controls */}
                <div className="space-y-2">
                  {cameraSupported ? (
                    <Button
                      onClick={isScanning ? stopScanning : startScanning}
                      className={`w-full text-sm sm:text-base ${isScanning ? "pulse-glow" : "glow-effect"}`}
                      disabled={isScanning}
                    >
                      {isScanning ? (
                        <>
                          <Zap className="h-4 w-4 mr-2 animate-pulse" />
                          Scanning...
                        </>
                      ) : (
                        <>
                          <Camera className="h-4 w-4 mr-2" />
                          Start Scanning
                        </>
                      )}
                    </Button>
                  ) : (
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <AlertTriangle className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-xs sm:text-sm text-muted-foreground">Camera not supported on this device</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Demo Products */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl">Demo Products</CardTitle>
                <CardDescription className="text-sm sm:text-base">Try scanning these sample products</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(DUMMY_PRODUCTS).map(([id, product]) => (
                  <Button
                    key={id}
                    variant="outline"
                    className="w-full justify-start bg-transparent text-sm sm:text-base"
                    onClick={() => simulateManualScan(id)}
                  >
                    <QrCode className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="truncate">
                      {product.name} - {product.brand}
                    </span>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Product Information */}
          <div className="space-y-4 sm:space-y-6">
            {scannedProduct ? (
              <>
                <Card className="bg-card/50 border-primary/20 glow-effect">
                  <CardHeader className="pb-3 sm:pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between space-y-2 sm:space-y-0">
                      <div className="flex-1">
                        <CardTitle className="text-lg sm:text-xl">{scannedProduct.name}</CardTitle>
                        <CardDescription className="text-base sm:text-lg">{scannedProduct.brand}</CardDescription>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-base sm:text-lg px-2 sm:px-3 py-1 self-start sm:self-center"
                      >
                        ₹{scannedProduct.price}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 sm:space-y-4">
                    {/* Expiry Information */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-muted/30 rounded-lg space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                        <span className="font-medium text-sm sm:text-base">Expiry Date</span>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-medium text-sm sm:text-base">{scannedProduct.expiryDate}</p>
                        <Badge variant={getExpiryStatus(scannedProduct.expiryDate).color} className="text-xs">
                          {getExpiryStatus(scannedProduct.expiryDate).text}
                        </Badge>
                      </div>
                    </div>

                    <Separator />

                    {/* Nutrition Information */}
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center text-sm sm:text-base">
                        <Info className="h-4 w-4 mr-2 text-primary" />
                        Nutrition (per 100g)
                      </h3>
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        <div className="text-center p-2 bg-muted/20 rounded">
                          <p className="text-lg sm:text-2xl font-bold text-primary">
                            {scannedProduct.nutrition.calories}
                          </p>
                          <p className="text-xs text-muted-foreground">Calories</p>
                        </div>
                        <div className="text-center p-2 bg-muted/20 rounded">
                          <p className="text-sm sm:text-lg font-semibold">{scannedProduct.nutrition.protein}</p>
                          <p className="text-xs text-muted-foreground">Protein</p>
                        </div>
                        <div className="text-center p-2 bg-muted/20 rounded">
                          <p className="text-sm sm:text-lg font-semibold">{scannedProduct.nutrition.carbs}</p>
                          <p className="text-xs text-muted-foreground">Carbs</p>
                        </div>
                        <div className="text-center p-2 bg-muted/20 rounded">
                          <p className="text-sm sm:text-lg font-semibold">{scannedProduct.nutrition.fat}</p>
                          <p className="text-xs text-muted-foreground">Fat</p>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Ingredients */}
                    <div>
                      <h3 className="font-semibold mb-2 text-sm sm:text-base">Ingredients</h3>
                      <div className="flex flex-wrap gap-2">
                        {scannedProduct.ingredients.map((ingredient, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {ingredient}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
                      <Button className="flex-1 glow-effect">Add to Cart</Button>
                      <Button variant="outline" className="bg-transparent">
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-card/50 border-primary/20">
                <CardContent className="py-8 sm:py-12">
                  <div className="text-center">
                    <QrCode className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-base sm:text-lg font-semibold mb-2">No Product Scanned</h3>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      Scan a QR code or try one of the demo products to see detailed information
                    </p>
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
