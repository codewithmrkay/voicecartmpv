import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, QrCode, DollarSign, Store, BarChart3, Bell, ShoppingCart, Users } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background mobile-safe-area">
      {/* Navigation */}
      <nav className="border-b border-border/20 backdrop-blur-sm">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-6 w-6 sm:h-8 sm:w-8 text-primary glow-text" />
              <h1 className="text-lg sm:text-2xl font-bold gradient-text">VoiceCart</h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-foreground hover:text-primary transition-colors">
                Features
              </a>
              <a href="#roles" className="text-foreground hover:text-primary transition-colors">
                Roles
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </a>
            </div>
            <button className="md:hidden p-3 text-foreground hover:text-primary mobile-touch-target">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-8 sm:py-12 md:py-20 px-3 sm:px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 gradient-text leading-tight mobile-text-wrap">
            Smart Shopping
            <br />
            Made Simple
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-2 sm:px-4 mobile-text-wrap">
            Voice-powered offline shopping with QR scanning, budget tracking, and smart navigation. Perfect for
            customers and shopkeepers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 sm:px-4">
            <Link href="/customer">
              <Button
                size="lg"
                className="glow-effect pulse-glow w-full sm:w-auto mobile-button-lg mobile-touch-target"
              >
                <Users className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                I'm a Customer
              </Button>
            </Link>
            <Link href="/shopkeeper">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent w-full sm:w-auto mobile-button-lg mobile-touch-target"
              >
                <Store className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                I'm a Shopkeeper
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="py-8 sm:py-12 md:py-20 px-3 sm:px-4 bg-card/10">
        <div className="container mx-auto">
          <h2 className="mobile-heading font-bold text-center mb-8 sm:mb-12 gradient-text">Choose Your Role</h2>
          <div className="mobile-grid-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
            <Card className="glass-card hover:border-primary/50 transition-all duration-300 glow-effect hover:shadow-xl">
              <CardHeader className="mobile-card-padding">
                <div className="flex items-center space-x-2">
                  <Users className="h-6 w-6 sm:h-8 sm:w-8 text-primary glow-text" />
                  <CardTitle className="text-lg sm:text-xl md:text-2xl">Customer</CardTitle>
                </div>
                <CardDescription className="text-sm sm:text-base md:text-lg mobile-text-wrap">
                  Smart shopping with voice commands and budget tracking
                </CardDescription>
              </CardHeader>
              <CardContent className="mobile-card-spacing mobile-card-padding pt-0">
                <div className="flex items-center space-x-2">
                  <Mic className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Voice-powered shopping lists</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Live budget tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <QrCode className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">QR scanning for product info</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Live offers & notifications</span>
                </div>
                <Link href="/customer">
                  <Button className="w-full mt-3 sm:mt-4 glow-effect pulse-glow mobile-touch-target">
                    Start Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="glass-card hover:border-primary/50 transition-all duration-300 glow-effect hover:shadow-xl">
              <CardHeader className="mobile-card-padding">
                <div className="flex items-center space-x-2">
                  <Store className="h-6 w-6 sm:h-8 sm:w-8 text-primary glow-text" />
                  <CardTitle className="text-lg sm:text-xl md:text-2xl">Shopkeeper</CardTitle>
                </div>
                <CardDescription className="text-sm sm:text-base md:text-lg mobile-text-wrap">
                  Manage your store with smart analytics and customer insights
                </CardDescription>
              </CardHeader>
              <CardContent className="mobile-card-spacing mobile-card-padding pt-0">
                <div className="flex items-center space-x-2">
                  <QrCode className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Store layout & QR generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Manage offers & promotions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Analytics dashboard</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  <span className="mobile-text">Customer insights</span>
                </div>
                <Link href="/shopkeeper">
                  <Button className="w-full mt-3 sm:mt-4 glow-effect pulse-glow mobile-touch-target">
                    Manage Store
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-8 sm:py-12 md:py-20 px-3 sm:px-4">
        <div className="container mx-auto">
          <h2 className="mobile-heading font-bold text-center mb-8 sm:mb-12 gradient-text">Powerful Features</h2>
          <div className="mobile-grid-3 gap-4 sm:gap-6 md:gap-8">
            <Card className="glass-card hover:border-primary/40 transition-all duration-300">
              <CardHeader className="text-center mobile-card-padding">
                <Mic className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4 glow-text mx-auto" />
                <CardTitle className="text-base sm:text-lg md:text-xl">Voice Commands</CardTitle>
              </CardHeader>
              <CardContent className="mobile-card-padding pt-0">
                <p className="text-muted-foreground mobile-text text-center mobile-text-wrap">
                  Create shopping lists using voice commands with text backup for convenience.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card hover:border-primary/40 transition-all duration-300">
              <CardHeader className="text-center mobile-card-padding">
                <DollarSign className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4 glow-text mx-auto" />
                <CardTitle className="text-base sm:text-lg md:text-xl">Budget Tracking</CardTitle>
              </CardHeader>
              <CardContent className="mobile-card-padding pt-0">
                <p className="text-muted-foreground mobile-text text-center mobile-text-wrap">
                  Real-time budget monitoring with voice updates as you shop.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card hover:border-primary/40 transition-all duration-300">
              <CardHeader className="text-center mobile-card-padding">
                <QrCode className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4 glow-text mx-auto" />
                <CardTitle className="text-base sm:text-lg md:text-xl">QR Scanning</CardTitle>
              </CardHeader>
              <CardContent className="mobile-card-padding pt-0">
                <p className="text-muted-foreground mobile-text text-center mobile-text-wrap">
                  Scan products for expiry dates, nutrition info, and store navigation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-8 sm:py-12 md:py-20 px-3 sm:px-4 bg-card/10">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="mobile-heading font-bold mb-6 sm:mb-8 gradient-text">About VoiceCart</h2>
          <p className="mobile-text text-muted-foreground mb-6 sm:mb-8 px-2 sm:px-4 mobile-text-wrap">
            VoiceCart revolutionizes offline shopping by combining voice technology, QR scanning, and smart analytics.
            Whether you're a customer looking for efficient shopping or a shopkeeper wanting to enhance customer
            experience, VoiceCart has you covered.
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 px-2 sm:px-4">
            <Badge variant="secondary" className="text-xs sm:text-sm md:text-lg py-1 sm:py-2 px-2 sm:px-3 md:px-4">
              Voice-Powered
            </Badge>
            <Badge variant="secondary" className="text-xs sm:text-sm md:text-lg py-1 sm:py-2 px-2 sm:px-3 md:px-4">
              Offline First
            </Badge>
            <Badge variant="secondary" className="text-xs sm:text-sm md:text-lg py-1 sm:py-2 px-2 sm:px-3 md:px-4">
              Smart Analytics
            </Badge>
            <Badge variant="secondary" className="text-xs sm:text-sm md:text-lg py-1 sm:py-2 px-2 sm:px-3 md:px-4">
              QR Integration
            </Badge>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/20 py-6 sm:py-8 px-3 sm:px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-4">
            <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <span className="text-base sm:text-lg md:text-xl font-bold gradient-text">VoiceCart</span>
          </div>
          <p className="text-muted-foreground mobile-text mobile-text-wrap">
            Smart offline shopping made simple. Built with Next.js 15.
          </p>
        </div>
      </footer>
    </div>
  )
}
