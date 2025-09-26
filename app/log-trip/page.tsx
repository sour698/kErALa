"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, Users, Plus, Trash2, Navigation, Save, ArrowLeft, AlertCircle, Route } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"

interface Traveler {
  id: string
  name: string
  age: string
  relationship: string
}

interface TripData {
  tripNumber: string
  origin: string
  destination: string
  mode: string
  startTime: string
  endTime: string
  travelers: Traveler[]
  notes: string
  purpose: string
  consent: boolean
  autoDetected: {
    location: boolean
    time: boolean
  }
}

interface CityCoordinates {
  name: string
  lat: number
  lng: number
}

const keralaCities: CityCoordinates[] = [
  { name: "Thiruvananthapuram", lat: 8.5241, lng: 76.9366 },
  { name: "Kochi", lat: 9.9312, lng: 76.2673 },
  { name: "Kozhikode", lat: 11.2588, lng: 75.7804 },
  { name: "Thrissur", lat: 10.5276, lng: 76.2144 },
  { name: "Kollam", lat: 8.8932, lng: 76.6141 },
  { name: "Palakkad", lat: 10.7867, lng: 76.6548 },
  { name: "Alappuzha", lat: 9.4981, lng: 76.3388 },
  { name: "Malappuram", lat: 11.0732, lng: 76.0740 },
  { name: "Kannur", lat: 11.8745, lng: 75.3704 },
  { name: "Kasaragod", lat: 12.4996, lng: 74.9869 },
  { name: "Kottayam", lat: 9.5916, lng: 76.5222 },
  { name: "Idukki", lat: 9.9189, lng: 76.9442 },
  { name: "Ernakulam", lat: 9.9816, lng: 76.2999 },
  { name: "Pathanamthitta", lat: 9.2648, lng: 76.7870 },
  { name: "Wayanad", lat: 11.6854, lng: 76.1320 },
  { name: "Munnar", lat: 10.0889, lng: 77.0595 },
  { name: "Thekkady", lat: 9.5833, lng: 77.1667 },
  { name: "Kovalam", lat: 8.4000, lng: 76.9800 },
  { name: "Varkala", lat: 8.7333, lng: 76.7167 },
  { name: "Kumarakom", lat: 9.6172, lng: 76.4295 },
  { name: "Bekal", lat: 12.4050, lng: 75.0300 },
  { name: "Athirappilly", lat: 10.2858, lng: 76.5711 },
  { name: "Vagamon", lat: 9.6833, lng: 76.9333 },
  { name: "Ponmudi", lat: 8.7667, lng: 77.1167 },
]

const travelModes = [
  "Car",
  "Bus",
  "Train",
  "Auto Rickshaw",
  "Taxi",
  "Motorcycle",
  "Bicycle",
  "Walking",
  "Boat",
  "Flight",
]

const relationships = ["Spouse", "Child", "Parent", "Sibling", "Friend", "Colleague", "Relative", "Other"]

const tripPurposes = [
  "Work/Commute",
  "Business",
  "Education",
  "Shopping",
  "Medical",
  "Tourism",
  "Visiting Friends/Relatives",
  "Entertainment",
  "Religious",
  "Personal",
  "Other"
]

// Haversine formula to calculate distance between two coordinates
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  return distance;
}

export default function LogTripPage() {
  const [tripData, setTripData] = useState<TripData>({
    tripNumber: "",
    origin: "",
    destination: "",
    mode: "",
    startTime: "",
    endTime: "",
    travelers: [],
    notes: "",
    purpose: "",
    consent: false,
    autoDetected: {
      location: false,
      time: false,
    },
  })

  const [currentLocation, setCurrentLocation] = useState<string>("")
  const [locationError, setLocationError] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [tripDistance, setTripDistance] = useState<number | null>(null)
  const [originCoords, setOriginCoords] = useState<{lat: number, lng: number} | null>(null)
  const [destinationCoords, setDestinationCoords] = useState<{lat: number, lng: number} | null>(null)

  // Auto-generate trip number
  useEffect(() => {
    const generateTripNumber = () => {
      const date = new Date()
      const timestamp = date.getTime().toString().slice(-6)
      return `KL${timestamp}`
    }

    setTripData((prev) => ({
      ...prev,
      tripNumber: generateTripNumber(),
      startTime: new Date().toISOString().slice(0, 16),
    }))
  }, [])

  // Calculate distance when origin or destination changes
  useEffect(() => {
    if (tripData.origin && tripData.destination) {
      const originCity = keralaCities.find(city => city.name === tripData.origin)
      const destinationCity = keralaCities.find(city => city.name === tripData.destination)
      
      if (originCity && destinationCity) {
        setOriginCoords({ lat: originCity.lat, lng: originCity.lng })
        setDestinationCoords({ lat: destinationCity.lat, lng: destinationCity.lng })
        
        const distance = calculateDistance(
          originCity.lat,
          originCity.lng,
          destinationCity.lat,
          destinationCity.lng
        )
        setTripDistance(distance)
      }
    } else {
      setTripDistance(null)
      setOriginCoords(null)
      setDestinationCoords(null)
    }
  }, [tripData.origin, tripData.destination])

  // Auto-detect location
  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulate reverse geocoding for demo
          const mockLocation = keralaCities[Math.floor(Math.random() * keralaCities.length)]
          setCurrentLocation(mockLocation.name)
          setTripData((prev) => ({
            ...prev,
            origin: mockLocation.name,
            autoDetected: { ...prev.autoDetected, location: true },
          }))
          setLocationError("")
        },
        (error) => {
          setLocationError("Unable to detect location. Please select manually.")
        },
      )
    } else {
      setLocationError("Geolocation is not supported by this browser.")
    }
  }

  // Auto-capture current time
  const captureCurrentTime = () => {
    const now = new Date().toISOString().slice(0, 16)
    setTripData((prev) => ({
      ...prev,
      startTime: now,
      autoDetected: { ...prev.autoDetected, time: true },
    }))
  }

  // Add traveler
  const addTraveler = () => {
    const newTraveler: Traveler = {
      id: Date.now().toString(),
      name: "",
      age: "",
      relationship: "",
    }
    setTripData((prev) => ({
      ...prev,
      travelers: [...prev.travelers, newTraveler],
    }))
  }

  // Remove traveler
  const removeTraveler = (id: string) => {
    setTripData((prev) => ({
      ...prev,
      travelers: prev.travelers.filter((t) => t.id !== id),
    }))
  }

  // Update traveler
  const updateTraveler = (id: string, field: keyof Traveler, value: string) => {
    setTripData((prev) => ({
      ...prev,
      travelers: prev.travelers.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
    }))
  }

  // Save trip data
  const saveTrip = async () => {
    if (!tripData.consent) {
      alert("Please provide consent for data collection.")
      return
    }

    if (!tripData.origin || !tripData.destination || !tripData.mode) {
      alert("Please fill in all required fields.")
      return
    }

    setIsSubmitting(true)

    try {
      // Get existing trips from localStorage
      const existingTrips = JSON.parse(localStorage.getItem("keralaTrips") || "[]")

      // Add new trip with timestamp
      const newTrip = {
        ...tripData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        status: "completed",
        distance: tripDistance,
        originCoords,
        destinationCoords
      }

      existingTrips.push(newTrip)
      localStorage.setItem("keralaTrips", JSON.stringify(existingTrips))

      setSubmitSuccess(true)

      // Reset form after 2 seconds
      setTimeout(() => {
        setTripData({
          tripNumber: `KL${Date.now().toString().slice(-6)}`,
          origin: "",
          destination: "",
          mode: "",
          startTime: new Date().toISOString().slice(0, 16),
          endTime: "",
          travelers: [],
          notes: "",
          purpose: "",
          consent: false,
          autoDetected: { location: false, time: false },
        })
        setTripDistance(null)
        setOriginCoords(null)
        setDestinationCoords(null)
        setSubmitSuccess(false)
      }, 2000)
    } catch (error) {
      console.error("Error saving trip:", error)
      alert("Error saving trip. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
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
              <h1 className="text-3xl font-bold text-foreground">Log Your Trip</h1>
              <p className="text-muted-foreground">Help us improve Kerala's transportation planning</p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            Trip #{tripData.tripNumber}
          </Badge>
        </div>

        {submitSuccess && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <AlertCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Trip logged successfully! Thank you for contributing to Kerala's transportation data.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trip Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5" />
                  Trip Details
                </CardTitle>
                <CardDescription>Enter your journey information. Some details can be auto-detected.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Origin */}
                <div className="space-y-2">
                  <Label htmlFor="origin">Origin *</Label>
                  <div className="flex space-x-2">
                    <Select
                      value={tripData.origin}
                      onValueChange={(value) => setTripData((prev) => ({ ...prev, origin: value }))}
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Select origin city" />
                      </SelectTrigger>
                      <SelectContent>
                        {keralaCities.map((city) => (
                          <SelectItem key={city.name} value={city.name}>
                            {city.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm" onClick={detectLocation} className="shrink-0 bg-transparent">
                      <Navigation className="h-4 w-4" />
                    </Button>
                  </div>
                  {tripData.origin && originCoords && (
                    <p className="text-xs text-muted-foreground">
                      Coordinates: ({originCoords.lat.toFixed(4)}, {originCoords.lng.toFixed(4)})
                    </p>
                  )}
                  {tripData.autoDetected.location && <p className="text-xs text-green-600">✓ Auto-detected location</p>}
                  {locationError && <p className="text-xs text-red-600">{locationError}</p>}
                </div>

                {/* Destination */}
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination *</Label>
                  <Select
                    value={tripData.destination}
                    onValueChange={(value) => setTripData((prev) => ({ ...prev, destination: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination city" />
                    </SelectTrigger>
                    <SelectContent>
                      {keralaCities.map((city) => (
                        <SelectItem key={city.name} value={city.name}>
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {tripData.destination && destinationCoords && (
                    <p className="text-xs text-muted-foreground">
                      Coordinates: ({destinationCoords.lat.toFixed(4)}, {destinationCoords.lng.toFixed(4)})
                    </p>
                  )}
                </div>

                {/* Trip Distance Display */}
                {tripDistance !== null && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-2">
                      <Route className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">
                        Trip Distance: {tripDistance.toFixed(1)} km
                      </span>
                    </div>
                  </div>
                )}

                {/* Mode of Travel */}
                <div className="space-y-2">
                  <Label htmlFor="mode">Mode of Travel *</Label>
                  <Select
                    value={tripData.mode}
                    onValueChange={(value) => setTripData((prev) => ({ ...prev, mode: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select travel mode" />
                    </SelectTrigger>
                    <SelectContent>
                      {travelModes.map((mode) => (
                        <SelectItem key={mode} value={mode}>
                          {mode}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Trip Purpose */}
                <div className="space-y-2">
                  <Label htmlFor="purpose">Trip Purpose *</Label>
                  <Select
                    value={tripData.purpose}
                    onValueChange={(value) => setTripData((prev) => ({ ...prev, purpose: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select trip purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      {tripPurposes.map((purpose) => (
                        <SelectItem key={purpose} value={purpose}>
                          {purpose}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Time Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <div className="flex space-x-2">
                      <Input
                        type="datetime-local"
                        value={tripData.startTime}
                        onChange={(e) => setTripData((prev) => ({ ...prev, startTime: e.target.value }))}
                        className="flex-1"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={captureCurrentTime}
                        className="shrink-0 bg-transparent"
                      >
                        <Clock className="h-4 w-4" />
                      </Button>
                    </div>
                    {tripData.autoDetected.time && <p className="text-xs text-green-600">✓ Auto-captured time</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time (Optional)</Label>
                    <Input
                      type="datetime-local"
                      value={tripData.endTime}
                      onChange={(e) => setTripData((prev) => ({ ...prev, endTime: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    placeholder="Any additional information about your trip..."
                    value={tripData.notes}
                    onChange={(e) => setTripData((prev) => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Travelers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="mr-2 h-5 w-5" />
                    Accompanying Travelers
                  </div>
                  <Button variant="outline" size="sm" onClick={addTraveler}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Traveler
                  </Button>
                </CardTitle>
                <CardDescription>Add details of people traveling with you (optional).</CardDescription>
              </CardHeader>
              <CardContent>
                {tripData.travelers.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No travelers added. Click "Add Traveler" to include companions.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {tripData.travelers.map((traveler, index) => (
                      <div key={traveler.id} className="p-4 border border-border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">Traveler {index + 1}</h4>
                          <Button variant="ghost" size="sm" onClick={() => removeTraveler(traveler.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div>
                            <Label htmlFor={`name-${traveler.id}`}>Name</Label>
                            <Input
                              placeholder="Full name"
                              value={traveler.name}
                              onChange={(e) => updateTraveler(traveler.id, "name", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor={`age-${traveler.id}`}>Age</Label>
                            <Input
                              type="number"
                              placeholder="Age"
                              value={traveler.age}
                              onChange={(e) => updateTraveler(traveler.id, "age", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor={`relationship-${traveler.id}`}>Relationship</Label>
                            <Select
                              value={traveler.relationship}
                              onValueChange={(value) => updateTraveler(traveler.id, "relationship", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select relationship" />
                              </SelectTrigger>
                              <SelectContent>
                                {relationships.map((rel) => (
                                  <SelectItem key={rel} value={rel}>
                                    {rel}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Consent & Privacy */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Data Consent</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="consent"
                    checked={tripData.consent}
                    onCheckedChange={(checked) => setTripData((prev) => ({ ...prev, consent: checked as boolean }))}
                  />
                  <div className="space-y-1">
                    <Label
                      htmlFor="consent"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I consent to data collection
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Your trip data will be used by NATPAC for transportation planning and research purposes only.
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="text-xs text-muted-foreground space-y-2">
                  <p>
                    <strong>Data Usage:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Transportation pattern analysis</li>
                    <li>Route optimization studies</li>
                    <li>Infrastructure planning</li>
                    <li>Tourism development research</li>
                  </ul>
                  <p className="mt-2">
                    <strong>Privacy:</strong> Personal information is anonymized for research purposes.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Trip Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Trip Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Trip Number:</span>
                  <span className="font-medium">{tripData.tripNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Route:</span>
                  <span className="font-medium">
                    {tripData.origin || "—"} → {tripData.destination || "—"}
                  </span>
                </div>
                {tripDistance !== null && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Distance:</span>
                    <span className="font-medium">{tripDistance.toFixed(1)} km</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Mode:</span>
                  <span className="font-medium">{tripData.mode || "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Purpose:</span>
                  <span className="font-medium">{tripData.purpose || "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Travelers:</span>
                  <span className="font-medium">{tripData.travelers.length + 1} person(s)</span>
                </div>

                <Separator />

                <Button className="w-full" onClick={saveTrip} disabled={isSubmitting || !tripData.consent}>
                  {isSubmitting ? (
                    <>Saving...</>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Trip
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/dashboard">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    View My Trips
                  </Button>
                </Link>
                <Link href="/recommendations">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Get AI Recommendations
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Cultural Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
