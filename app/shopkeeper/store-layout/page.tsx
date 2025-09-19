"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, ArrowLeft, QrCode, Download, MapPin, Save } from "lucide-react"
import Link from "next/link"

interface StoreSection {
  id: string
  name: string
  aisle: string
  x: number
  y: number
}

export default function StoreLayoutPage() {
  const [sections, setSections] = useState<StoreSection[]>([
    { id: "1", name: "Grains & Cereals", aisle: "A1-A3", x: 20, y: 30 },
    { id: "2", name: "Dairy Products", aisle: "B1-B2", x: 60, y: 30 },
    { id: "3", name: "Fresh Vegetables", aisle: "C1-C4", x: 20, y: 70 },
    { id: "4", name: "Fresh Fruits", aisle: "D1-D3", x: 60, y: 70 },
    { id: "5", name: "Household Items", aisle: "E1-E2", x: 40, y: 50 },
  ])
  const [selectedSection, setSelectedSection] = useState<StoreSection | null>(null)
  const [qrGenerated, setQrGenerated] = useState(false)

  const handleSectionClick = (section: StoreSection) => {
    setSelectedSection(section)
  }

  const updateSection = (id: string, updates: Partial<StoreSection>) => {
    setSections((prev) => prev.map((section) => (section.id === id ? { ...section, ...updates } : section)))
    if (selectedSection?.id === id) {
      setSelectedSection({ ...selectedSection, ...updates })
    }
  }

  const generateQR = () => {
    setQrGenerated(true)
    // In real app, this would generate actual QR code
  }

  const downloadQR = () => {
    // Simulate QR code download
    const link = document.createElement("a")
    link.href = "/store-layout-qr-code.jpg"
    link.download = "store-layout-qr.png"
    link.click()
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
            <h1 className="text-3xl font-bold gradient-text">Store Layout Manager</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={generateQR} className="glow-effect">
              <QrCode className="h-4 w-4 mr-2" />
              Generate QR
            </Button>
            {qrGenerated && (
              <Button onClick={downloadQR} variant="outline" className="bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Store Layout Editor */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card/50 border-primary/20 glow-effect">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Store Layout</span>
                </CardTitle>
                <CardDescription>Click on sections to edit their details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[4/3] bg-muted/20 rounded-lg border-2 border-dashed border-border/40 overflow-hidden">
                  {/* Store Map Background */}
                  <div className="absolute inset-0 p-4">
                    {/* Entrance */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-primary/20 px-4 py-2 rounded-lg border border-primary/40">
                      <span className="text-sm font-medium">Entrance</span>
                    </div>

                    {/* Store Sections */}
                    {sections.map((section) => (
                      <div
                        key={section.id}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
                          selectedSection?.id === section.id ? "scale-110 z-10" : "hover:scale-105"
                        }`}
                        style={{
                          left: `${section.x}%`,
                          top: `${section.y}%`,
                        }}
                        onClick={() => handleSectionClick(section)}
                      >
                        <div
                          className={`p-3 rounded-lg border-2 text-center min-w-[120px] ${
                            selectedSection?.id === section.id
                              ? "bg-primary/30 border-primary glow-effect"
                              : "bg-card/60 border-primary/20 hover:border-primary/40"
                          }`}
                        >
                          <p className="text-sm font-medium">{section.name}</p>
                          <p className="text-xs text-muted-foreground">{section.aisle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">Interactive Layout</Badge>
                    <Badge variant="outline">{sections.length} Sections</Badge>
                  </div>
                  <Button variant="outline" className="bg-transparent">
                    <Save className="h-4 w-4 mr-2" />
                    Save Layout
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upload Layout */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Upload Store Image</CardTitle>
                <CardDescription>Upload a floor plan or store image to overlay sections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border/40 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop your store layout image here, or click to browse
                  </p>
                  <Button variant="outline" className="bg-transparent">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose File
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section Editor */}
          <div className="space-y-6">
            {selectedSection ? (
              <Card className="bg-card/50 border-primary/20 glow-effect">
                <CardHeader>
                  <CardTitle>Edit Section</CardTitle>
                  <CardDescription>Modify section details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="section-name">Section Name</Label>
                    <Input
                      id="section-name"
                      value={selectedSection.name}
                      onChange={(e) => updateSection(selectedSection.id, { name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="aisle-number">Aisle Number</Label>
                    <Input
                      id="aisle-number"
                      value={selectedSection.aisle}
                      onChange={(e) => updateSection(selectedSection.id, { aisle: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="x-position">X Position (%)</Label>
                      <Input
                        id="x-position"
                        type="number"
                        min="0"
                        max="100"
                        value={selectedSection.x}
                        onChange={(e) => updateSection(selectedSection.id, { x: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="y-position">Y Position (%)</Label>
                      <Input
                        id="y-position"
                        type="number"
                        min="0"
                        max="100"
                        value={selectedSection.y}
                        onChange={(e) => updateSection(selectedSection.id, { y: Number(e.target.value) })}
                      />
                    </div>
                  </div>

                  <Button className="w-full glow-effect">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-card/50 border-primary/20">
                <CardContent className="py-12">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Select a Section</h3>
                    <p className="text-muted-foreground">Click on any section in the layout to edit its details</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* QR Code Preview */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Navigation QR Code</CardTitle>
                <CardDescription>QR code for customer navigation</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                {qrGenerated ? (
                  <div className="space-y-4">
                    <div className="w-48 h-48 mx-auto bg-white rounded-lg p-4 glow-effect">
                      <img src="/store-layout-qr-code.jpg" alt="Store Layout QR Code" className="w-full h-full" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Customers can scan this QR code to access store navigation
                    </p>
                    <Button onClick={downloadQR} className="w-full glow-effect">
                      <Download className="h-4 w-4 mr-2" />
                      Download QR Code
                    </Button>
                  </div>
                ) : (
                  <div className="py-8">
                    <QrCode className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Generate QR code to enable customer navigation</p>
                    <Button onClick={generateQR} className="glow-effect">
                      <QrCode className="h-4 w-4 mr-2" />
                      Generate QR Code
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
