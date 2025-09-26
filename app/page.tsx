"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import {
  MapPin,
  Clock,
  Users,
  ShoppingBag,
  BarChart3,
  Palmtree,
  Waves,
  Star,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  BookOpen,
} from "lucide-react"
import { TripForm } from "@/components/trip-form"
import { QuickRecommendations } from "@/components/ai-recommendations"
import { ShoppingCartWidget } from "@/components/shopping-cart"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState("en")

  const translations = {
    en: {
      title: "Yatrica : Kerala Tourism App",
      subtitle: "Discover God's Own Country with AI-Powered Recommendations",
      description:
        "Plan your perfect Kerala journey with intelligent trip logging, cultural experiences, and data-driven insights for NATPAC transportation planning.",
      logTrip: "Log a Trip",
      viewDashboard: "View Dashboard",
      shopCultural: "Cultural Shop",
      travelDiary: "Travel Diary",
      about: "About",
      contact: "Contact",
      features: "Features",
      aiRecommendations: "AI Recommendations",
      aiDesc: "Get personalized suggestions for places, budget, and timeline based on your preferences.",
      tripLogging: "Smart Trip Logging",
      tripDesc: "Automatically capture trip details with GPS and manual input for comprehensive data collection.",
      culturalShopping: "Cultural Marketplace",
      culturalDesc: "Shop authentic Kerala handicrafts, ornaments, and cultural memories.",
      dataAnalytics: "Data Analytics",
      dataDesc: "Advanced visualization and insights for transportation planning and research.",
      popularDestinations: "Popular Destinations",
      recentTrips: "Recent Trip Logs",
      testimonials: "What Travelers Say",
    },
    ml: {
      title: "കേരള യാത്രാ ആസൂത്രകൻ",
      subtitle: "AI-പവർഡ് ശുപാർശകളോടെ ദൈവത്തിന്റെ സ്വന്തം നാട് കണ്ടെത്തുക",
      description:
        "NATPAC ഗതാഗത ആസൂത്രണത്തിനായി ബുദ്ധിപരമായ യാത്രാ ലോഗിംഗ്, സാംസ്കാരിക അനുഭവങ്ങൾ, ഡാറ്റാ-ഡ്രിവൻ ഇൻസൈറ്റുകൾ എന്നിവ ഉപയോഗിച്ച് നിങ്ങളുടെ മികച്ച കേരള യാത്ര ആസൂത്രണം ചെയ്യുക.",
      logTrip: "യാത്ര രേഖപ്പെടുത്തുക",
      viewDashboard: "ഡാഷ്ബോർഡ് കാണുക",
      shopCultural: "സാംസ്കാരിക കട",
      travelDiary: "യാത്രാ ഡയറി",
      about: "കുറിച്ച്",
      contact: "ബന്ധപ്പെടുക",
      features: "സവിശേഷതകൾ",
      aiRecommendations: "AI ശുപാർശകൾ",
      aiDesc: "നിങ്ങളുടെ മുൻഗണനകൾ അടിസ്ഥാനമാക്കി സ്ഥലങ്ങൾ, ബജറ്റ്, സമയക്രമം എന്നിവയ്ക്കായി വ്യക്തിഗതമാക്കിയ നിർദ്ദേശങ്ങൾ നേടുക.",
      tripLogging: "സ്മാർട്ട് ട്രിപ്പ് ലോഗിംഗ്",
      tripDesc: "സമഗ്രമായ ഡാറ്റ ശേഖരണത്തിനായി GPS, മാനുവൽ ഇൻപുട്ട് എന്നിവ ഉപയോഗിച്ച് യാത്രാ വിശദാംശങ്ങൾ സ്വയമേവ പിടിച്ചെടുക്കുക.",
      culturalShopping: "സാംസ്കാരിക മാർക്കറ്റ്പ്ലേസ്",
      culturalDesc: "ആധികാരിക കേരള കരകൗശല വസ്തുക്കൾ, ആഭരണങ്ങൾ, സാംസ്കാരിക ഓർമ്മകൾ എന്നിവ വാങ്ങുക.",
      dataAnalytics: "ഡാറ്റ അനലിറ്റിക്സ്",
      dataDesc: "ഗതാഗത ആസൂത്രണത്തിനും ഗവേഷണത്തിനുമായി വിപുലമായ വിഷ്വലൈസേഷനും ഇൻസൈറ്റുകളും.",
      popularDestinations: "ജനപ്രിയ ലക്ഷ്യസ്ഥാനങ്ങൾ",
      recentTrips: "സമീപകാല യാത്രാ ലോഗുകൾ",
      testimonials: "യാത്രികർ പറയുന്നത്",
    },
  }

  const t = translations[currentLanguage as keyof typeof translations]

  const destinations = [
    { name: "Munnar", image: "/munnar-tea-gardens-kerala.jpg", trips: 1247 },
    { name: "Alleppey", image: "/alleppey-backwaters-kerala.jpg", trips: 892 },
    { name: "Kochi", image: "/kochi-fort-kerala.jpg", trips: 1156 },
    { name: "Thekkady", image: "/thekkady-wildlife-kerala.jpg", trips: 634 },
  ]

  const recentTrips = [
    { from: "Kochi", to: "Munnar", mode: "Car", time: "2 hours ago", travelers: 4 },
    { from: "Trivandrum", to: "Kovalam", mode: "Bus", time: "5 hours ago", travelers: 2 },
    { from: "Calicut", to: "Wayanad", mode: "Train", time: "1 day ago", travelers: 6 },
  ]

  const testimonials = [
    {
      name: "Priya Nair",
      location: "Kochi",
      text: "The AI recommendations helped us discover hidden gems in Kerala!",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      location: "Bangalore",
      text: "Trip logging made our journey planning so much easier.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      location: "USA",
      text: "Amazing cultural shopping experience with authentic Kerala products.",
      rating: 5,
    },
  ]

  const handleQuickTripLog = (tripData: any) => {
    // Save to localStorage for demo
    const existingTrips = JSON.parse(localStorage.getItem("keralaTrips") || "[]")
    const newTrip = {
      ...tripData,
      id: Date.now().toString(),
      tripNumber: `KL${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: "completed",
    }
    existingTrips.push(newTrip)
    localStorage.setItem("keralaTrips", JSON.stringify(existingTrips))

    // Show success message
    alert("Trip logged successfully!")
  }

  useEffect(() => {
    // GSAP scroll animations would be initialized here
    // For demo purposes, we'll use CSS animations
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Palmtree className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">Yatrica</span>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                {t.features}
              </a>
              <a href="#destinations" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                Destinations
              </a>
              <Link href="/diary" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                {t.travelDiary}
              </Link>
              <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                {t.about}
              </Link>
              <Link href="/contact" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                {t.contact}
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentLanguage(currentLanguage === "en" ? "ml" : "en")}
              >
                {currentLanguage === "en" ? "മലയാളം" : "English"}
              </Button>
              <ThemeToggle />
            </div>

            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border">
              <div className="flex flex-col space-y-3 pt-4">
                <a href="#features" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                  {t.features}
                </a>
                <a href="#destinations" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                  Destinations
                </a>
                <Link href="/diary" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                  {t.travelDiary}
                </Link>
                <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                  {t.about}
                </Link>
                <Link href="/contact" className="text-foreground/80 hover:text-primary transition-colors font-medium">
                  {t.contact}
                </Link>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentLanguage(currentLanguage === "en" ? "ml" : "en")}
                    className="w-fit"
                  >
                    {currentLanguage === "en" ? "മലയാളം" : "English"}
                  </Button>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden kerala-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />

        {/* 3D Elements */}
        <div className="absolute top-20 left-10 float-animation">
          <Palmtree className="h-16 w-16 text-primary opacity-20" />
        </div>
        <div className="absolute top-32 right-20 wave-animation">
          <Waves className="h-12 w-12 text-secondary opacity-30" />
        </div>
        <div className="absolute bottom-20 left-1/4 float-animation" style={{ animationDelay: "1s" }}>
          <Palmtree className="h-20 w-20 text-primary opacity-15" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">{t.title}</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 text-balance">{t.subtitle}</p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">{t.description}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
            <Link href="/log-trip">
              <Button size="lg" className="text-lg px-6 py-4 w-full sm:w-auto">
                <MapPin className="mr-2 h-5 w-5" />
                {t.logTrip}
              </Button>
            </Link>
            <Link href="/recommendations">
              <Button variant="outline" size="lg" className="text-lg px-6 py-4 w-full sm:w-auto bg-transparent">
                <Sparkles className="mr-2 h-5 w-5" />
                AI Recommendations
              </Button>
            </Link>
            <Link href="/diary">
              <Button variant="outline" size="lg" className="text-lg px-6 py-4 w-full sm:w-auto bg-transparent">
                <BookOpen className="mr-2 h-5 w-5" />
                {t.travelDiary}
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="text-lg px-6 py-4 w-full sm:w-auto bg-transparent">
                <BarChart3 className="mr-2 h-5 w-5" />
                {t.viewDashboard}
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="secondary" size="lg" className="text-lg px-6 py-4 w-full sm:w-auto">
                <ShoppingBag className="mr-2 h-5 w-5" />
                {t.shopCultural}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">{t.features}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>{t.aiRecommendations}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{t.aiDesc}</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-secondary/10 rounded-full w-fit">
                  <MapPin className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle>{t.tripLogging}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{t.tripDesc}</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
                  <ShoppingBag className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>{t.culturalShopping}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{t.culturalDesc}</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-chart-1/10 rounded-full w-fit">
                  <BarChart3 className="h-8 w-8 text-chart-1" />
                </div>
                <CardTitle>{t.dataAnalytics}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{t.dataDesc}</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="destinations" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">{t.popularDestinations}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((destination, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="relative">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-primary text-white font-bold shadow-lg">
                      {destination.trips} trips
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{destination.name}</h3>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Explore <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Trips */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">{t.recentTrips}</h2>

          <div className="max-w-2xl mx-auto space-y-4">
            {recentTrips.map((trip, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">
                          {trip.from} → {trip.to}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-foreground/70">
                          <span className="flex items-center">
                            <Clock className="mr-1 h-4 w-4" />
                            {trip.time}
                          </span>
                          <span className="flex items-center">
                            <Users className="mr-1 h-4 w-4" />
                            <span className="text-foreground/70">{trip.travelers}</span>{" "}
                            <span className="text-foreground/70">travelers</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline">{trip.mode}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations & Shopping Section - UPDATED */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">AI-Powered Travel & Shopping</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Get personalized recommendations and shop authentic Kerala cultural items all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <div className="lg:col-span-1">
              <TripForm onSubmit={handleQuickTripLog} />
            </div>
            <div className="lg:col-span-1">
              <QuickRecommendations />
            </div>
            <div className="lg:col-span-1">
              <ShoppingCartWidget />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link href="/recommendations">
              <Button size="lg" className="text-lg px-8 py-6 w-full sm:w-auto">
                <Sparkles className="mr-2 h-5 w-5" />
                Explore AI Recommendations
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 w-full sm:w-auto bg-transparent">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Browse Cultural Shop
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">{t.testimonials}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-4 text-pretty">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-foreground/70">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <Palmtree className="h-6 w-6 text-primary" />
                <span className="font-bold">Yatrica</span>
              </div>
              <p className="text-foreground/70 text-sm text-pretty">
                Powered by NATPAC for intelligent transportation planning and Kerala tourism development.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <Link href="/log-trip" className="hover:text-primary transition-colors">
                    Trip Logging
                  </Link>
                </li>
                <li>
                  <Link href="/recommendations" className="hover:text-primary transition-colors">
                    AI Recommendations
                  </Link>
                </li>
                <li>
                  <Link href="/diary" className="hover:text-primary transition-colors">
                    Travel Diary
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-primary transition-colors">
                    Data Analytics
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-primary transition-colors">
                    Cultural Shop
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Destinations</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Munnar
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Alleppey
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Kochi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Thekkady
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    About NATPAC
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-foreground/70">
            <p>&copy; 2025 Yatrica- NATPAC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
