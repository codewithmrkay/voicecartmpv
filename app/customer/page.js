"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Mic,
  Plus,
  Trash2,
  Check,
  DollarSign,
  ShoppingCart,
  ArrowLeft,
  Volume2,
  Edit3,
  Bell,
  QrCode,
  Navigation,
} from "lucide-react"
import Link from "next/link"

const CATEGORIES = {
  grains: ["aata", "rice", "dal", "wheat", "quinoa", "oats", "dahi", "paneer", "pyaz"],
  dairy: ["milk", "cheese", "yogurt", "butter", "cream", "dahi", "paneer", "makhan"],
  vegetables: ["onion", "potato", "tomato", "carrot", "spinach", "pyaz", "aloo", "tamatar", "gajar", "palak"],
  fruits: ["apple", "banana", "orange", "mango", "grapes", "seb", "kela", "santra", "aam", "angoor"],
  spices: ["salt", "pepper", "turmeric", "cumin", "coriander", "namak", "kali mirch", "haldi", "jeera", "dhania"],
  household: ["soap", "detergent", "shampoo", "toothpaste", "tissue", "sabun", "kapde dhone ka powder"],
}

const DUMMY_PRICES = {
  aata: 45,
  "wheat flour": 45,
  rice: 80,
  "basmati rice": 80,
  dal: 120,
  "toor dal": 120,
  milk: 60,
  dahi: 40,
  yogurt: 40,
  paneer: 180,
  onion: 30,
  pyaz: 30,
  potato: 25,
  aloo: 25,
  apple: 150,
  seb: 150,
  soap: 35,
  sabun: 35,
  salt: 20,
  namak: 20,
  oil: 140,
  tel: 140,
}

export default function CustomerPage() {
  const [items, setItems] = useState([])
  const [budget, setBudget] = useState(1000)
  const [currentSpent, setCurrentSpent] = useState(0)
  const [isListening, setIsListening] = useState(false)
  const [newItem, setNewItem] = useState("")
  const [voiceSupported, setVoiceSupported] = useState(false)

  useEffect(() => {
    // Check if speech recognition is supported
    setVoiceSupported("webkitSpeechRecognition" in window || "SpeechRecognition" in window)

    const dummyItems = [
      { id: "1", name: "Aata (Wheat Flour)", category: "grains", price: 45, quantity: 2, purchased: false },
      { id: "2", name: "Basmati Rice", category: "grains", price: 80, quantity: 1, purchased: false },
      { id: "3", name: "Toor Dal", category: "grains", price: 120, quantity: 1, purchased: false },
      { id: "4", name: "Milk", category: "dairy", price: 60, quantity: 2, purchased: false },
      { id: "5", name: "Pyaz (Onions)", category: "vegetables", price: 30, quantity: 1, purchased: false },
    ]
    setItems(dummyItems)
  }, [])

  useEffect(() => {
    const spent = items.filter((item) => item.purchased).reduce((sum, item) => sum + item.price * item.quantity, 0)
    setCurrentSpent(spent)
  }, [items])

  const startVoiceRecognition = () => {
    if (!voiceSupported) return

    setIsListening(true)
    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "hi-IN" // Hindi language support

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase()
      addItemFromVoice(transcript)
      setIsListening(false)
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const addItemFromVoice = (transcript) => {
    // Simple parsing - in real app would use NLP
    let itemName = transcript
    let quantity = 1

    // Extract quantity if mentioned
    const quantityMatch = transcript.match(/(एक|दो|तीन|चार|पांच|\d+)\s*(.+)/)
    if (quantityMatch) {
      const hindiNumbers = { एक: 1, दो: 2, तीन: 3, चार: 4, पांच: 5 }
      quantity = hindiNumbers[quantityMatch[1]] || Number.parseInt(quantityMatch[1]) || 1
      itemName = quantityMatch[2]
    }

    addItem(itemName, quantity)
  }

  const addItem = (name, quantity = 1) => {
    if (!name.trim()) return

    const category = getCategoryForItem(name.toLowerCase())
    const price = getEstimatedPrice(name.toLowerCase())

    const newShoppingItem = {
      id: Date.now().toString(),
      name: name.charAt(0).toUpperCase() + name.slice(1),
      category,
      price,
      quantity,
      purchased: false,
    }

    setItems((prev) => [...prev, newShoppingItem])
    setNewItem("")
  }

  const getCategoryForItem = (itemName) => {
    for (const [category, items] of Object.entries(CATEGORIES)) {
      if (items.some((item) => itemName.includes(item) || item.includes(itemName))) {
        return category
      }
    }
    return "other"
  }

  const getEstimatedPrice = (itemName) => {
    for (const [key, price] of Object.entries(DUMMY_PRICES)) {
      if (itemName.includes(key) || key.includes(itemName)) {
        return price
      }
    }
    return Math.floor(Math.random() * 100) + 20 // Random price between 20-120
  }

  const togglePurchased = (id) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, purchased: !item.purchased }
          // Voice feedback for budget with Hindi female voice
          if (updatedItem.purchased && "speechSynthesis" in window) {
            const totalCost = updatedItem.price * updatedItem.quantity
            const newTotal = currentSpent + totalCost
            const remaining = budget - newTotal

            const utterance = new SpeechSynthesisUtterance(
              `${updatedItem.name} joda gaya ${totalCost} rupaye mein. Bacha hua budget: ${remaining} rupaye`,
            )

            // Set Hindi female voice
            const voices = speechSynthesis.getVoices()
            const hindiVoice =
              voices.find((voice) => voice.lang.includes("hi") && voice.name.toLowerCase().includes("female")) ||
              voices.find((voice) => voice.lang.includes("hi"))

            if (hindiVoice) {
              utterance.voice = hindiVoice
            }
            utterance.lang = "hi-IN"
            utterance.rate = 0.9
            utterance.pitch = 1.1

            speechSynthesis.speak(utterance)
          }
          return updatedItem
        }
        return item
      }),
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const sortedItems = [...items].sort((a, b) => {
    // Sort by category to group similar items together
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category)
    }
    return a.name.localeCompare(b.name)
  })

  const groupedItems = sortedItems.reduce((groups, item) => {
    const category = item.category
    if (!groups[category]) {
      groups[category] = []
    }
    groups[category].push(item)
    return groups
  }, {})

  const budgetPercentage = (currentSpent / budget) * 100

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text">Customer Dashboard</h1>
          </div>
        </div>

        <Card className="glass-card glow-effect hover:shadow-xl transition-all duration-300 mb-4 sm:mb-6">
          <CardHeader className="pb-3 sm:pb-6">
            <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
              <Edit3 className="h-4 w-4 sm:h-5 sm:w-5 text-primary glow-text" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription className="text-sm sm:text-base">Access key features instantly</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <Link href="/customer/notifications">
                <Button
                  variant="outline"
                  className="w-full justify-start glass-button bg-transparent h-auto py-3 sm:h-12"
                >
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-primary glow-text flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium text-sm sm:text-base">View Offers</div>
                    <div className="text-xs text-muted-foreground">Live deals & discounts</div>
                  </div>
                </Button>
              </Link>
              <Link href="/customer/qr-scanner">
                <Button
                  variant="outline"
                  className="w-full justify-start glass-button bg-transparent h-auto py-3 sm:h-12"
                >
                  <QrCode className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-primary glow-text flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium text-sm sm:text-base">Scan Product</div>
                    <div className="text-xs text-muted-foreground">Get expiry & nutrition info</div>
                  </div>
                </Button>
              </Link>
              <Link href="/customer/store-navigation">
                <Button
                  variant="outline"
                  className="w-full justify-start glass-button bg-transparent h-auto py-3 sm:h-12 sm:col-span-2 lg:col-span-1"
                >
                  <Navigation className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-primary glow-text flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium text-sm sm:text-base">Store Navigation</div>
                    <div className="text-xs text-muted-foreground">Find items quickly</div>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Shopping List */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Add Item Section */}
            <Card className="glass-card glow-effect hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                  <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 text-primary glow-text" />
                  <span>Create Shopping List</span>
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Hindi mein boliye ya type kariye (Speak in Hindi or type to add items)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <Input
                    placeholder="Add item (e.g., 'do kilo chawal', 'dahi', '2 kg rice')"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addItem(newItem)}
                    className="flex-1 glass-button text-sm sm:text-base"
                  />
                  <Button onClick={() => addItem(newItem)} size="sm" className="glow-effect w-full sm:w-auto">
                    <Plus className="h-4 w-4 mr-1 sm:mr-0" />
                    <span className="sm:hidden">Add Item</span>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <Button
                    onClick={startVoiceRecognition}
                    disabled={!voiceSupported || isListening}
                    className={`flex-1 text-sm sm:text-base ${isListening ? "pulse-glow" : "glow-effect"}`}
                  >
                    {isListening ? (
                      <>
                        <Volume2 className="h-4 w-4 mr-2 animate-pulse" />
                        Sun raha hun... (Listening...)
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4 mr-2" />
                        Hindi mein boliye (Voice Add)
                      </>
                    )}
                  </Button>
                  {!voiceSupported && (
                    <Badge variant="secondary" className="self-center glass-button text-xs sm:text-sm">
                      Voice not supported
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Shopping List Items */}
            <Card className="glass-card hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl">Shopping List ({items.length} items)</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Organized by category for efficient shopping
                </CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(groupedItems).length === 0 ? (
                  <p className="text-muted-foreground text-center py-6 sm:py-8 text-sm sm:text-base">
                    No items in your list. Add some items using voice or text input.
                  </p>
                ) : (
                  <div className="space-y-4 sm:space-y-6">
                    {Object.entries(groupedItems).map(([category, categoryItems]) => (
                      <div key={category}>
                        <div className="flex items-center space-x-2 mb-2 sm:mb-3">
                          <Badge variant="secondary" className="capitalize glass-button text-xs sm:text-sm">
                            {category}
                          </Badge>
                          <Separator className="flex-1" />
                        </div>
                        <div className="space-y-2">
                          {categoryItems.map((item) => (
                            <div
                              key={item.id}
                              className={`flex items-center justify-between p-2 sm:p-3 rounded-lg border transition-all duration-300 ${
                                item.purchased
                                  ? "glass-card border-primary/40 opacity-75 glow-effect"
                                  : "glass-button hover:border-primary/50 hover:shadow-md"
                              }`}
                            >
                              <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                                <Button
                                  size="sm"
                                  variant={item.purchased ? "default" : "outline"}
                                  onClick={() => togglePurchased(item.id)}
                                  className={`flex-shrink-0 ${item.purchased ? "glow-effect" : "glass-button"}`}
                                >
                                  <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                                <div className="min-w-0 flex-1">
                                  <p
                                    className={`font-medium text-sm sm:text-base truncate ${item.purchased ? "line-through" : ""}`}
                                  >
                                    {item.name}
                                  </p>
                                  <p className="text-xs sm:text-sm text-muted-foreground">
                                    ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                                  </p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeItem(item.id)}
                                className="glass-button flex-shrink-0 ml-2"
                              >
                                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 text-destructive" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Budget Tracking Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="glass-card glow-effect hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
                  <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-primary glow-text" />
                  <span>Budget Tracker</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Spent</span>
                    <span className="font-medium">₹{currentSpent}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Budget</span>
                    <span className="font-medium">₹{budget}</span>
                  </div>
                  <Progress value={budgetPercentage} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>Remaining</span>
                    <span className={`font-medium ${budget - currentSpent < 0 ? "text-destructive" : "text-primary"}`}>
                      ₹{budget - currentSpent}
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <label className="text-sm font-medium">Set Budget</label>
                  <Input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    placeholder="Enter budget"
                    className="glass-button"
                  />
                </div>

                {budgetPercentage > 90 && (
                  <div className="p-3 glass-card border-destructive/30 rounded-lg">
                    <p className="text-sm text-destructive font-medium">Budget Alert!</p>
                    <p className="text-xs text-destructive/80">You're close to your budget limit.</p>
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
