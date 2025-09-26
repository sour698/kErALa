"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, BookOpen, MapPin, Calendar, Star, Save, Trash2, Edit3, User } from "lucide-react"
import Link from "next/link"

interface TripData {
  id: string
  tripNumber: string
  user: {
    name: string
    email: string
    phone?: string
    id: string
  }
  origin: string
  destination: string
  mode: string
  startTime: string
  endTime: string
  travelers: number
  purpose: string
  timestamp: string
}

interface DiaryEntry {
  id: string
  tripId: string
  userId: string
  userName: string
  userEmail: string
  title: string
  content: string
  rating: number
  photos: string[]
  highlights: string[]
  recommendations: string
  timestamp: string
  location: string
}

export default function TravelDiaryPage() {
  const [trips, setTrips] = useState<TripData[]>([])
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([])
  const [selectedTrip, setSelectedTrip] = useState<string>("")
  const [isEditing, setIsEditing] = useState(false)
  const [editingEntry, setEditingEntry] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    rating: 5,
    highlights: "",
    recommendations: "",
    location: "",
  })

  useEffect(() => {
    // Load trips
    const savedTrips = localStorage.getItem("keralaTrips")
    if (savedTrips) {
      const parsedTrips = JSON.parse(savedTrips)
      
      // Validate trip data structure
      const validatedTrips = parsedTrips.map((trip: any) => ({
        id: trip.id || Date.now().toString(),
        tripNumber: trip.tripNumber || `TRIP-${Date.now()}`,
        user: {
          name: trip.user?.name || 'Unknown User',
          email: trip.user?.email || '',
          phone: trip.user?.phone || '',
          id: trip.user?.id || Date.now().toString(),
          ...trip.user
        },
        origin: trip.origin || '',
        destination: trip.destination || '',
        mode: trip.mode || '',
        startTime: trip.startTime || '',
        endTime: trip.endTime || '',
        travelers: trip.travelers || 1,
        purpose: trip.purpose || '',
        timestamp: trip.timestamp || new Date().toISOString(),
        ...trip
      }))
      
      setTrips(validatedTrips)
    }

    // Load diary entries
    const savedEntries = localStorage.getItem("keralaDiaryEntries")
    if (savedEntries) {
      setDiaryEntries(JSON.parse(savedEntries))
    }
  }, [])

  const saveDiaryEntry = () => {
    if (!selectedTrip || !formData.title || !formData.content) {
      alert("Please fill in all required fields")
      return
    }

    const selectedTripData = trips.find((trip) => trip.id === selectedTrip)
    if (!selectedTripData) return

    const entry: DiaryEntry = {
      id: editingEntry || Date.now().toString(),
      tripId: selectedTrip,
      userId: selectedTripData.user.id,
      userName: selectedTripData.user.name,
      userEmail: selectedTripData.user.email,
      title: formData.title,
      content: formData.content,
      rating: formData.rating,
      photos: [],
      highlights: formData.highlights
        .split(",")
        .map((h) => h.trim())
        .filter((h) => h),
      recommendations: formData.recommendations,
      timestamp: new Date().toISOString(),
      location: formData.location || `${selectedTripData.origin} → ${selectedTripData.destination}`,
    }

    let updatedEntries
    if (editingEntry) {
      updatedEntries = diaryEntries.map((e) => (e.id === editingEntry ? entry : e))
    } else {
      updatedEntries = [...diaryEntries, entry]
    }

    setDiaryEntries(updatedEntries)
    localStorage.setItem("keralaDiaryEntries", JSON.stringify(updatedEntries))

    // Dispatch event for dashboard to refresh
    window.dispatchEvent(new CustomEvent("diaryUpdated"))

    // Reset form
    setFormData({
      title: "",
      content: "",
      rating: 5,
      highlights: "",
      recommendations: "",
      location: "",
    })
    setSelectedTrip("")
    setIsEditing(false)
    setEditingEntry(null)
  }

  const editEntry = (entry: DiaryEntry) => {
    setFormData({
      title: entry.title,
      content: entry.content,
      rating: entry.rating,
      highlights: entry.highlights.join(", "),
      recommendations: entry.recommendations,
      location: entry.location,
    })
    setSelectedTrip(entry.tripId)
    setIsEditing(true)
    setEditingEntry(entry.id)
  }

  const deleteEntry = (entryId: string) => {
    if (confirm("Are you sure you want to delete this diary entry?")) {
      const updatedEntries = diaryEntries.filter((e) => e.id !== entryId)
      setDiaryEntries(updatedEntries)
      localStorage.setItem("keralaDiaryEntries", JSON.stringify(updatedEntries))
      window.dispatchEvent(new CustomEvent("diaryUpdated"))
    }
  }

  const cancelEdit = () => {
    setFormData({
      title: "",
      content: "",
      rating: 5,
      highlights: "",
      recommendations: "",
      location: "",
    })
    setSelectedTrip("")
    setIsEditing(false)
    setEditingEntry(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground flex items-center">
                  <BookOpen className="mr-2 h-6 w-6 text-primary" />
                  Travel Diary
                </h1>
                <p className="text-sm text-foreground/70">Share your Kerala travel experiences</p>
              </div>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">View Analytics</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Diary Entry Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Edit3 className="mr-2 h-5 w-5" />
                {isEditing ? "Edit Diary Entry" : "Write New Entry"}
              </CardTitle>
              <CardDescription>
                {isEditing ? "Update your travel experience" : "Share your travel experience and memories"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="trip-select">Select Your Trip *</Label>
                <Select value={selectedTrip} onValueChange={setSelectedTrip}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a trip to write about" />
                  </SelectTrigger>
                  <SelectContent>
                    {trips.map((trip) => (
                      <SelectItem key={trip.id} value={trip.id}>
                        {trip.tripNumber} - {trip.origin} → {trip.destination} ({trip.user?.name || 'Unknown User'})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="title">Entry Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Amazing backwater cruise in Alleppey"
                />
              </div>

              <div>
                <Label htmlFor="location">Specific Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Kumarakom Lake Resort"
                />
              </div>

              <div>
                <Label htmlFor="rating">Experience Rating</Label>
                <Select
                  value={formData.rating.toString()}
                  onValueChange={(value) => setFormData({ ...formData, rating: Number.parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">⭐⭐⭐⭐⭐ Excellent</SelectItem>
                    <SelectItem value="4">⭐⭐⭐⭐ Very Good</SelectItem>
                    <SelectItem value="3">⭐⭐⭐ Good</SelectItem>
                    <SelectItem value="2">⭐⭐ Fair</SelectItem>
                    <SelectItem value="1">⭐ Poor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="content">Your Experience *</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Describe your travel experience, what you saw, how you felt, memorable moments..."
                  rows={6}
                />
              </div>

              <div>
                <Label htmlFor="highlights">Trip Highlights</Label>
                <Input
                  id="highlights"
                  value={formData.highlights}
                  onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                  placeholder="Separate with commas: sunset cruise, spice garden, local food"
                />
              </div>

              <div>
                <Label htmlFor="recommendations">Recommendations</Label>
                <Textarea
                  id="recommendations"
                  value={formData.recommendations}
                  onChange={(e) => setFormData({ ...formData, recommendations: e.target.value })}
                  placeholder="Tips for future travelers, places to visit, things to avoid..."
                  rows={3}
                />
              </div>

              <div className="flex space-x-2">
                <Button onClick={saveDiaryEntry} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  {isEditing ? "Update Entry" : "Save Entry"}
                </Button>
                {isEditing && (
                  <Button variant="outline" onClick={cancelEdit}>
                    Cancel
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Diary Entries List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Travel Stories</h2>
              <Badge variant="outline">{diaryEntries.length} entries</Badge>
            </div>

            {diaryEntries.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No diary entries yet</p>
                  <p className="text-sm text-muted-foreground">Start writing about your Kerala adventures!</p>
                </CardContent>
              </Card>
            ) : (
              diaryEntries.map((entry) => {
                const trip = trips.find((t) => t.id === entry.tripId)
                return (
                  <Card key={entry.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{entry.title}</CardTitle>
                          <CardDescription className="flex items-center space-x-2 mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{entry.location}</span>
                            <span>•</span>
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                            <span>•</span>
                            <User className="h-3 w-3" />
                            <span>{entry.userName}</span>
                          </CardDescription>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex">
                            {Array.from({ length: entry.rating }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => editEntry(entry)}>
                            <Edit3 className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deleteEntry(entry.id)}>
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-foreground/80 mb-3">{entry.content}</p>

                      {entry.highlights.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-medium text-muted-foreground mb-1">Highlights:</p>
                          <div className="flex flex-wrap gap-1">
                            {entry.highlights.map((highlight, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {entry.recommendations && (
                        <div className="mb-3">
                          <p className="text-xs font-medium text-muted-foreground mb-1">Recommendations:</p>
                          <p className="text-xs text-foreground/70">{entry.recommendations}</p>
                        </div>
                      )}

                      {trip && (
                        <div className="text-xs text-muted-foreground">
                          Related Trip: {trip.tripNumber} ({trip.mode})
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}