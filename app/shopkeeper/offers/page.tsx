"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, ArrowLeft, Edit, Trash2, Calendar, Percent, Gift } from "lucide-react"
import Link from "next/link"

interface Offer {
  id: string
  title: string
  description: string
  discount: string
  category: string
  startDate: string
  endDate: string
  isActive: boolean
  festival?: string
}

const DUMMY_OFFERS: Offer[] = [
  {
    id: "1",
    title: "Diwali Special - Household Items",
    description: "Get amazing discounts on all household essentials for Diwali cleaning",
    discount: "30",
    category: "Household",
    startDate: "2024-10-20",
    endDate: "2024-11-05",
    isActive: true,
    festival: "Diwali",
  },
  {
    id: "2",
    title: "Navratri Grains & Dal Offer",
    description: "Special prices on premium grains and dal for Navratri fasting",
    discount: "25",
    category: "Grains",
    startDate: "2024-10-15",
    endDate: "2024-10-24",
    isActive: true,
    festival: "Navratri",
  },
  {
    id: "3",
    title: "Weekend Dairy Sale",
    description: "Fresh dairy products at unbeatable prices this weekend",
    discount: "20",
    category: "Dairy",
    startDate: "2024-10-19",
    endDate: "2024-10-20",
    isActive: true,
  },
]

export default function OffersPage() {
  const [offers, setOffers] = useState<Offer[]>(DUMMY_OFFERS)
  const [isCreating, setIsCreating] = useState(false)
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null)
  const [newOffer, setNewOffer] = useState<Partial<Offer>>({
    title: "",
    description: "",
    discount: "",
    category: "",
    startDate: "",
    endDate: "",
    festival: "",
  })

  const handleCreateOffer = () => {
    if (!newOffer.title || !newOffer.discount || !newOffer.category) return

    const offer: Offer = {
      id: Date.now().toString(),
      title: newOffer.title!,
      description: newOffer.description || "",
      discount: newOffer.discount!,
      category: newOffer.category!,
      startDate: newOffer.startDate || new Date().toISOString().split("T")[0],
      endDate: newOffer.endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      isActive: true,
      festival: newOffer.festival || undefined,
    }

    setOffers((prev) => [offer, ...prev])
    setNewOffer({
      title: "",
      description: "",
      discount: "",
      category: "",
      startDate: "",
      endDate: "",
      festival: "",
    })
    setIsCreating(false)
  }

  const toggleOfferStatus = (id: string) => {
    setOffers((prev) => prev.map((offer) => (offer.id === id ? { ...offer, isActive: !offer.isActive } : offer)))
  }

  const deleteOffer = (id: string) => {
    setOffers((prev) => prev.filter((offer) => offer.id !== id))
  }

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate)
    const today = new Date()
    const diffTime = end.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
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
            <h1 className="text-3xl font-bold gradient-text">Manage Offers</h1>
          </div>
          <Button onClick={() => setIsCreating(true)} className="glow-effect">
            <Plus className="h-4 w-4 mr-2" />
            Create Offer
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Offers List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create/Edit Form */}
            {(isCreating || editingOffer) && (
              <Card className="bg-card/50 border-primary/20 glow-effect">
                <CardHeader>
                  <CardTitle>{isCreating ? "Create New Offer" : "Edit Offer"}</CardTitle>
                  <CardDescription>Fill in the details for your promotional offer</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Offer Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Diwali Special Sale"
                        value={newOffer.title}
                        onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="discount">Discount (%)</Label>
                      <Input
                        id="discount"
                        type="number"
                        placeholder="e.g., 30"
                        value={newOffer.discount}
                        onChange={(e) => setNewOffer({ ...newOffer, discount: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your offer..."
                      value={newOffer.description}
                      onChange={(e) => setNewOffer({ ...newOffer, description: e.target.value })}
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={newOffer.category}
                        onValueChange={(value) => setNewOffer({ ...newOffer, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Household">Household</SelectItem>
                          <SelectItem value="Grains">Grains</SelectItem>
                          <SelectItem value="Dairy">Dairy</SelectItem>
                          <SelectItem value="Fruits">Fruits</SelectItem>
                          <SelectItem value="Vegetables">Vegetables</SelectItem>
                          <SelectItem value="All">All Categories</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="start-date">Start Date</Label>
                      <Input
                        id="start-date"
                        type="date"
                        value={newOffer.startDate}
                        onChange={(e) => setNewOffer({ ...newOffer, startDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="end-date">End Date</Label>
                      <Input
                        id="end-date"
                        type="date"
                        value={newOffer.endDate}
                        onChange={(e) => setNewOffer({ ...newOffer, endDate: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="festival">Festival (Optional)</Label>
                    <Select
                      value={newOffer.festival}
                      onValueChange={(value) => setNewOffer({ ...newOffer, festival: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select festival" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Diwali">Diwali</SelectItem>
                        <SelectItem value="Navratri">Navratri</SelectItem>
                        <SelectItem value="Holi">Holi</SelectItem>
                        <SelectItem value="Eid">Eid</SelectItem>
                        <SelectItem value="Christmas">Christmas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={handleCreateOffer} className="flex-1 glow-effect">
                      {isCreating ? "Create Offer" : "Save Changes"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsCreating(false)
                        setEditingOffer(null)
                        setNewOffer({
                          title: "",
                          description: "",
                          discount: "",
                          category: "",
                          startDate: "",
                          endDate: "",
                          festival: "",
                        })
                      }}
                      className="bg-transparent"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Offers List */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Your Offers ({offers.length})</CardTitle>
                <CardDescription>Manage your promotional campaigns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className={`p-4 rounded-lg border transition-all ${
                      offer.isActive
                        ? "bg-card/30 border-primary/20 hover:border-primary/40"
                        : "bg-card/10 border-border/20 opacity-75"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {offer.festival && (
                            <Badge variant="outline" className="text-xs">
                              <Gift className="h-3 w-3 mr-1" />
                              {offer.festival}
                            </Badge>
                          )}
                          <Badge variant="secondary" className="text-xs">
                            {offer.category}
                          </Badge>
                          <Badge variant={offer.isActive ? "default" : "secondary"} className="text-xs">
                            {offer.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-lg">{offer.title}</h3>
                        <p className="text-sm text-muted-foreground">{offer.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{offer.discount}% OFF</div>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{getDaysRemaining(offer.endDate)} days left</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {offer.startDate} to {offer.endDate}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant={offer.isActive ? "secondary" : "default"}
                          onClick={() => toggleOfferStatus(offer.id)}
                        >
                          {offer.isActive ? "Deactivate" : "Activate"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteOffer(offer.id)}
                          className="bg-transparent"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Offer Stats */}
            <Card className="bg-card/50 border-primary/20 glow-effect">
              <CardHeader>
                <CardTitle>Offer Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Offers</span>
                  <Badge variant="secondary">{offers.length}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Offers</span>
                  <Badge variant="default">{offers.filter((o) => o.isActive).length}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Festival Offers</span>
                  <Badge variant="secondary">{offers.filter((o) => o.festival).length}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Avg. Discount</span>
                  <Badge variant="secondary">
                    {Math.round(offers.reduce((sum, o) => sum + Number.parseInt(o.discount), 0) / offers.length)}%
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Templates */}
            <Card className="bg-card/50 border-primary/20">
              <CardHeader>
                <CardTitle>Quick Templates</CardTitle>
                <CardDescription>Pre-made offer templates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    setNewOffer({
                      title: "Weekend Special",
                      description: "Special weekend discounts on all items",
                      discount: "15",
                      category: "All",
                      startDate: new Date().toISOString().split("T")[0],
                      endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
                    })
                    setIsCreating(true)
                  }}
                >
                  <Percent className="h-4 w-4 mr-2" />
                  Weekend Special
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    setNewOffer({
                      title: "Festival Celebration",
                      description: "Celebrate with amazing discounts",
                      discount: "30",
                      category: "All",
                      festival: "Diwali",
                      startDate: new Date().toISOString().split("T")[0],
                      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
                    })
                    setIsCreating(true)
                  }}
                >
                  <Gift className="h-4 w-4 mr-2" />
                  Festival Special
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
