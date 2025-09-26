"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Clock,
  IndianRupee,
  Star,
  Camera,
  Mountain,
  TreePine,
  Building,
  Utensils,
  ArrowLeft,
  Sparkles,
  Calendar,
  Heart,
  Navigation,
} from "lucide-react"
import Link from "next/link"

interface Recommendation {
  id: string
  name: string
  type: "attraction" | "activity" | "restaurant" | "accommodation"
  description: string
  rating: number
  estimatedCost: number
  duration: string
  image: string
  tags: string[]
  distance?: string
}

interface ItineraryDay {
  day: number
  date: string
  places: Recommendation[]
  totalCost: number
  totalDuration: string
}

const keralaCities = [
  {
    name: "Thiruvananthapuram",
    region: "South",
    attractions: ["Kovalam Beach", "Padmanabhaswamy Temple", "Napier Museum"],
  },
  { name: "Kochi", region: "Central", attractions: ["Fort Kochi", "Chinese Fishing Nets", "Mattancherry Palace"] },
  { name: "Munnar", region: "Hills", attractions: ["Tea Gardens", "Eravikulam National Park", "Mattupetty Dam"] },
  { name: "Alleppey", region: "Backwaters", attractions: ["Houseboat Cruise", "Vembanad Lake", "Alappuzha Beach"] },
  {
    name: "Thekkady",
    region: "Wildlife",
    attractions: ["Periyar Wildlife Sanctuary", "Spice Plantations", "Bamboo Rafting"],
  },
  { name: "Wayanad", region: "Hills", attractions: ["Chembra Peak", "Soochipara Falls", "Edakkal Caves"] },
  { name: "Kozhikode", region: "North", attractions: ["Kappad Beach", "Beypore Port", "Mishkal Mosque"] },
  {
    name: "Thrissur",
    region: "Central",
    attractions: ["Vadakkunnathan Temple", "Thrissur Pooram", "Athirapally Falls"],
  },
  { name: "Varkala", region: "Coast", attractions: ["Varkala Cliff", "Papanasam Beach", "Janardhana Temple"] },
  { name: "Kumarakom", region: "Backwaters", attractions: ["Bird Sanctuary", "Backwater Cruise", "Ayurveda Centers"] },
]

const budgetRanges = [
  { label: "Budget (₹1,000-3,000/day)", min: 1000, max: 3000, category: "budget" },
  { label: "Mid-range (₹3,000-8,000/day)", min: 3000, max: 8000, category: "midrange" },
  { label: "Luxury (₹8,000-20,000/day)", min: 8000, max: 20000, category: "luxury" },
  { label: "Ultra-luxury (₹20,000+/day)", min: 20000, max: 50000, category: "ultra" },
]

const travelPreferences = [
  { id: "nature", label: "Nature & Wildlife", icon: TreePine },
  { id: "culture", label: "Culture & Heritage", icon: Building },
  { id: "adventure", label: "Adventure Sports", icon: Mountain },
  { id: "relaxation", label: "Relaxation & Wellness", icon: Heart },
  { id: "food", label: "Food & Cuisine", icon: Utensils },
  { id: "photography", label: "Photography", icon: Camera },
]

export default function RecommendationsPage() {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    budget: [5000],
    duration: [3],
    travelers: 2,
    preferences: [] as string[],
  })

  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState("form")

  // Mock AI recommendation data
  const mockRecommendations: Recommendation[] = [
    {
      id: "1",
      name: "Munnar Tea Gardens",
      type: "attraction",
      description: "Sprawling tea plantations with breathtaking mountain views and fresh mountain air.",
      rating: 4.8,
      estimatedCost: 500,
      duration: "3-4 hours",
      image: "/munnar-tea-gardens-kerala.jpg",
      tags: ["Nature", "Photography", "Scenic"],
      distance: "2.5 km from city center",
    },
    {
      id: "2",
      name: "Alleppey Houseboat Cruise",
      type: "activity",
      description: "Traditional Kerala houseboat experience through serene backwaters.",
      rating: 4.9,
      estimatedCost: 3500,
      duration: "Full day",
      image: "/alleppey-backwaters-kerala.jpg",
      tags: ["Backwaters", "Relaxation", "Cultural"],
      distance: "Backwater network",
    },
    {
      id: "3",
      name: "Spice Garden Restaurant",
      type: "restaurant",
      description: "Authentic Kerala cuisine with traditional spices and local ingredients.",
      rating: 4.6,
      estimatedCost: 800,
      duration: "1-2 hours",
      image: "/kerala-spice-restaurant.jpg",
      tags: ["Food", "Local Cuisine", "Spices"],
    },
    {
      id: "4",
      name: "Periyar Wildlife Sanctuary",
      type: "attraction",
      description: "Home to elephants, tigers, and diverse wildlife in natural habitat.",
      rating: 4.7,
      estimatedCost: 1200,
      duration: "Half day",
      image: "/thekkady-wildlife-kerala.jpg",
      tags: ["Wildlife", "Nature", "Adventure"],
      distance: "15 km from Thekkady",
    },
    {
      id: "5",
      name: "Ayurveda Wellness Center",
      type: "activity",
      description: "Traditional Ayurvedic treatments and wellness therapies.",
      rating: 4.5,
      estimatedCost: 2500,
      duration: "2-3 hours",
      image: "/kerala-ayurveda-spa.jpg",
      tags: ["Wellness", "Relaxation", "Traditional"],
    },
    {
      id: "6",
      name: "Fort Kochi Heritage Walk",
      type: "activity",
      description: "Guided tour through historic Fort Kochi with colonial architecture.",
      rating: 4.4,
      estimatedCost: 600,
      duration: "2-3 hours",
      image: "/kochi-fort-kerala.jpg",
      tags: ["Heritage", "Culture", "Walking Tour"],
    },
  ]

  const togglePreference = (prefId: string) => {
    setFormData((prev) => ({
      ...prev,
      preferences: prev.preferences.includes(prefId)
        ? prev.preferences.filter((p) => p !== prefId)
        : [...prev.preferences, prefId],
    }))
  }

  const generateRecommendations = async () => {
    setIsGenerating(true)

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Filter and customize recommendations based on user preferences
    let filteredRecommendations = mockRecommendations.filter((rec) => {
      const budgetMatch = rec.estimatedCost <= formData.budget[0]
      const preferenceMatch =
        formData.preferences.length === 0 ||
        rec.tags.some((tag) =>
          formData.preferences.some((pref) => tag.toLowerCase().includes(pref) || pref.includes(tag.toLowerCase())),
        )
      return budgetMatch && preferenceMatch
    })

    // Add location-specific recommendations
    if (formData.destination) {
      const destinationCity = keralaCities.find((city) => city.name === formData.destination)
      if (destinationCity) {
        // Add city-specific attractions (mock data)
        const cityRecommendations = destinationCity.attractions.map((attraction, index) => ({
          id: `city-${index}`,
          name: attraction,
          type: "attraction" as const,
          description: `Popular attraction in ${destinationCity.name}, ${destinationCity.region} Kerala.`,
          rating: 4.3 + Math.random() * 0.6,
          estimatedCost: Math.floor(Math.random() * 1000) + 300,
          duration: ["1-2 hours", "2-3 hours", "Half day"][Math.floor(Math.random() * 3)],
          image: "/placeholder.svg?height=200&width=300&query=" + attraction.replace(/\s+/g, "+"),
          tags: [destinationCity.region, "Local", "Popular"],
        }))
        filteredRecommendations = [...filteredRecommendations, ...cityRecommendations]
      }
    }

    setRecommendations(filteredRecommendations.slice(0, 8))

    // Generate itinerary
    generateItinerary(filteredRecommendations.slice(0, 6))

    setIsGenerating(false)
    setActiveTab("recommendations")
  }

  const generateItinerary = (recs: Recommendation[]) => {
    const days: ItineraryDay[] = []
    const duration = formData.duration[0]
    const recsPerDay = Math.ceil(recs.length / duration)

    for (let i = 0; i < duration; i++) {
      const dayRecs = recs.slice(i * recsPerDay, (i + 1) * recsPerDay)
      const totalCost = dayRecs.reduce((sum, rec) => sum + rec.estimatedCost, 0)

      days.push({
        day: i + 1,
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString(),
        places: dayRecs,
        totalCost,
        totalDuration: `${dayRecs.length * 3} hours`,
      })
    }

    setItinerary(days)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "attraction":
        return <MapPin className="h-4 w-4" />
      case "activity":
        return <Star className="h-4 w-4" />
      case "restaurant":
        return <Utensils className="h-4 w-4" />
      case "accommodation":
        return <Building className="h-4 w-4" />
      default:
        return <MapPin className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center">
                <Sparkles className="mr-3 h-8 w-8 text-primary" />
                AI Travel Recommendations
              </h1>
              <p className="text-muted-foreground">Get personalized Kerala travel suggestions powered by AI</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="form">Preferences</TabsTrigger>
            <TabsTrigger value="recommendations" disabled={recommendations.length === 0}>
              Recommendations
            </TabsTrigger>
            <TabsTrigger value="itinerary" disabled={itinerary.length === 0}>
              Itinerary
            </TabsTrigger>
          </TabsList>

          {/* Preferences Form */}
          <TabsContent value="form" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Location & Budget */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Navigation className="mr-2 h-5 w-5" />
                      Travel Details
                    </CardTitle>
                    <CardDescription>Tell us about your travel plans</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="origin">Starting From</Label>
                        <ScrollArea className="h-32 w-full border rounded-md">
                          <div className="p-2 space-y-1">
                            {keralaCities.map((city) => (
                              <div
                                key={city.name}
                                className={`p-2 rounded cursor-pointer hover:bg-muted transition-colors ${
                                  formData.origin === city.name ? "bg-primary text-primary-foreground" : ""
                                }`}
                                onClick={() => setFormData((prev) => ({ ...prev, origin: city.name }))}
                              >
                                <div className="font-medium">{city.name}</div>
                                <div className="text-xs text-muted-foreground">{city.region} Kerala</div>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="destination">Going To</Label>
                        <ScrollArea className="h-32 w-full border rounded-md">
                          <div className="p-2 space-y-1">
                            {keralaCities.map((city) => (
                              <div
                                key={city.name}
                                className={`p-2 rounded cursor-pointer hover:bg-muted transition-colors ${
                                  formData.destination === city.name ? "bg-primary text-primary-foreground" : ""
                                }`}
                                onClick={() => setFormData((prev) => ({ ...prev, destination: city.name }))}
                              >
                                <div className="font-medium">{city.name}</div>
                                <div className="text-xs text-muted-foreground">{city.region} Kerala</div>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Daily Budget: ₹{formData.budget[0].toLocaleString()}</Label>
                        <Slider
                          value={formData.budget}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, budget: value }))}
                          max={25000}
                          min={1000}
                          step={500}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>₹1,000</span>
                          <span>₹25,000+</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Duration: {formData.duration[0]} days</Label>
                          <Slider
                            value={formData.duration}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, duration: value }))}
                            max={14}
                            min={1}
                            step={1}
                            className="w-full"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="travelers">Travelers</Label>
                          <Input
                            type="number"
                            min="1"
                            max="20"
                            value={formData.travelers}
                            onChange={(e) =>
                              setFormData((prev) => ({ ...prev, travelers: Number.parseInt(e.target.value) || 1 }))
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Preferences */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="mr-2 h-5 w-5" />
                      Travel Preferences
                    </CardTitle>
                    <CardDescription>What interests you most? (Select multiple)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-3">
                      {travelPreferences.map((pref) => {
                        const Icon = pref.icon
                        const isSelected = formData.preferences.includes(pref.id)

                        return (
                          <div
                            key={pref.id}
                            className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                              isSelected
                                ? "border-primary bg-primary/5 shadow-sm"
                                : "border-border hover:border-primary/50"
                            }`}
                            onClick={() => togglePreference(pref.id)}
                          >
                            <div className="flex items-center space-x-3">
                              <Icon className={`h-5 w-5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                              <span className={`font-medium ${isSelected ? "text-primary" : "text-foreground"}`}>
                                {pref.label}
                              </span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Trip Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Route:</span>
                      <span className="font-medium">
                        {formData.origin || "—"} → {formData.destination || "—"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{formData.duration[0]} days</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="font-medium">₹{formData.budget[0].toLocaleString()}/day</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Travelers:</span>
                      <span className="font-medium">{formData.travelers} person(s)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interests:</span>
                      <span className="font-medium">{formData.preferences.length} selected</span>
                    </div>

                    <Separator />

                    <Button
                      className="w-full"
                      onClick={generateRecommendations}
                      disabled={isGenerating || !formData.destination}
                    >
                      {isGenerating ? (
                        <>
                          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                          Generating AI Recommendations...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Get AI Recommendations
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Recommendations */}
          <TabsContent value="recommendations" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Personalized Recommendations</h2>
              <p className="text-muted-foreground">
                Based on your preferences for {formData.destination} • {formData.duration[0]} days • ₹
                {formData.budget[0].toLocaleString()}/day
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec) => (
                <Card key={rec.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img src={rec.image || "/placeholder.svg"} alt={rec.name} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-background/90">
                        {getTypeIcon(rec.type)}
                        <span className="ml-1 capitalize">{rec.type}</span>
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-background/90">
                        <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                        {rec.rating}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{rec.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3 text-pretty">{rec.description}</p>

                    <div className="flex items-center justify-between text-sm mb-3">
                      <div className="flex items-center text-muted-foreground">
                        <IndianRupee className="h-4 w-4 mr-1" />₹{rec.estimatedCost.toLocaleString()}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {rec.duration}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {rec.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {rec.distance && <p className="text-xs text-muted-foreground mb-3">{rec.distance}</p>}

                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      Add to Itinerary
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Itinerary */}
          <TabsContent value="itinerary" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Your AI-Generated Itinerary</h2>
              <p className="text-muted-foreground">
                {formData.duration[0]}-day trip to {formData.destination} • Total estimated cost: ₹
                {itinerary.reduce((sum, day) => sum + day.totalCost, 0).toLocaleString()}
              </p>
            </div>

            <div className="space-y-6">
              {itinerary.map((day) => (
                <Card key={day.day}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Calendar className="mr-2 h-5 w-5" />
                        Day {day.day} - {day.date}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <Clock className="mr-1 h-4 w-4" />
                          {day.totalDuration}
                        </span>
                        <span className="flex items-center">
                          <IndianRupee className="mr-1 h-4 w-4" />₹{day.totalCost.toLocaleString()}
                        </span>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {day.places.map((place, index) => (
                        <div key={place.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                          <div className="flex-shrink-0">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-primary">{index + 1}</span>
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm">{place.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{place.duration}</p>
                            <div className="flex items-center mt-2 text-xs text-muted-foreground">
                              <IndianRupee className="h-3 w-3 mr-1" />₹{place.estimatedCost.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-center space-x-4">
              <Button variant="outline">Export Itinerary</Button>
              <Button>Book This Trip</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
