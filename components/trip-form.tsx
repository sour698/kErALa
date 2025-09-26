"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { MapPin, Navigation, Clock, Users, User } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TripFormProps {
  onSubmit?: (data: any) => void
  className?: string
}

export function TripForm({ onSubmit, className }: TripFormProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    userPhone: "",
    origin: "",
    destination: "",
    mode: "",
    startTime: "",
    endTime: "",
    travelers: 1,
    purpose: "work",
    consent: false,
  })

  const keralaCities = [
    "Thiruvananthapuram",
    "Kochi",
    "Kozhikode",
    "Thrissur",
    "Kollam",
    "Palakkad",
    "Alappuzha",
    "Malappuram",
    "Kannur",
    "Kasaragod",
    "Kottayam",
    "Idukki",
  ]

  const travelModes = ["Car", "Bus", "Train", "Auto Rickshaw", "Taxi", "Motorcycle", "Bicycle", "Walking", "Boat"]
  const purposes = ["work", "education", "healthcare", "shopping", "recreation", "social", "business", "other"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.consent) {
      toast({
        title: "Consent Required",
        description: "Please provide consent for data collection to proceed.",
        variant: "destructive",
      })
      return
    }

    if (
      !formData.userName ||
      !formData.userEmail ||
      !formData.origin ||
      !formData.destination ||
      !formData.mode ||
      !formData.startTime
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields including your name and email.",
        variant: "destructive",
      })
      return
    }

    const tripData = {
      id: Date.now().toString(),
      tripNumber: `KL${Date.now().toString().slice(-6)}`,
      user: {
        name: formData.userName,
        email: formData.userEmail,
        phone: formData.userPhone,
        id: `user_${formData.userEmail.replace(/[^a-zA-Z0-9]/g, "_")}`,
      },
      origin: formData.origin,
      destination: formData.destination,
      mode: formData.mode.toLowerCase(),
      startTime: formData.startTime,
      endTime: formData.endTime || formData.startTime,
      travelers: formData.travelers,
      purpose: formData.purpose,
      timestamp: new Date().toISOString(),
      consent: formData.consent,
    }

    const existingTrips = JSON.parse(localStorage.getItem("keralaTrips") || "[]")
    const updatedTrips = [...existingTrips, tripData]
    localStorage.setItem("keralaTrips", JSON.stringify(updatedTrips))

    window.dispatchEvent(new CustomEvent("tripAdded", { detail: tripData }))

    toast({
      title: "Trip Logged Successfully!",
      description: `Trip ${tripData.tripNumber} has been recorded for transportation planning.`,
    })

    setFormData({
      userName: "",
      userEmail: "",
      userPhone: "",
      origin: "",
      destination: "",
      mode: "",
      startTime: "",
      endTime: "",
      travelers: 1,
      purpose: "work",
      consent: false,
    })

    onSubmit?.(tripData)
  }

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const mockCity = keralaCities[Math.floor(Math.random() * keralaCities.length)]
          setFormData((prev) => ({ ...prev, origin: mockCity }))
        },
        (error) => {
          console.error("Location detection failed:", error)
        },
      )
    }
  }

  const captureCurrentTime = () => {
    const now = new Date().toISOString().slice(0, 16)
    setFormData((prev) => ({ ...prev, startTime: now }))
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MapPin className="mr-2 h-5 w-5" />
          Quick Trip Log
        </CardTitle>
        <CardDescription>Log your current journey with smart auto-detection</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4 p-4 bg-muted/30 rounded-lg border">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4 text-primary" />
              <Label className="text-sm font-medium">Traveler Information</Label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="userName">Full Name *</Label>
                <Input
                  id="userName"
                  value={formData.userName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, userName: e.target.value }))}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userEmail">Email Address *</Label>
                <Input
                  id="userEmail"
                  type="email"
                  value={formData.userEmail}
                  onChange={(e) => setFormData((prev) => ({ ...prev, userEmail: e.target.value }))}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="userPhone">Phone Number (Optional)</Label>
              <Input
                id="userPhone"
                type="tel"
                value={formData.userPhone}
                onChange={(e) => setFormData((prev) => ({ ...prev, userPhone: e.target.value }))}
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="origin">From *</Label>
              <div className="flex space-x-2">
                <Select
                  value={formData.origin}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, origin: value }))}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Origin" />
                  </SelectTrigger>
                  <SelectContent>
                    {keralaCities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button type="button" variant="outline" size="sm" onClick={detectLocation}>
                  <Navigation className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="destination">To *</Label>
              <Select
                value={formData.destination}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, destination: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Destination" />
                </SelectTrigger>
                <SelectContent>
                  {keralaCities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mode">Travel Mode *</Label>
              <Select
                value={formData.mode}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, mode: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="How are you traveling?" />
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

            <div className="space-y-2">
              <Label htmlFor="startTime">Start Time *</Label>
              <div className="flex space-x-2">
                <Input
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => setFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                  className="flex-1"
                />
                <Button type="button" variant="outline" size="sm" onClick={captureCurrentTime}>
                  <Clock className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="travelers">Number of Travelers</Label>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <Input
                  type="number"
                  min="1"
                  max="20"
                  value={formData.travelers}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, travelers: Number.parseInt(e.target.value) || 1 }))
                  }
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="purpose">Trip Purpose</Label>
              <Select
                value={formData.purpose}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, purpose: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {purposes.map((purpose) => (
                    <SelectItem key={purpose} value={purpose}>
                      {purpose.charAt(0).toUpperCase() + purpose.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="endTime">End Time (Optional)</Label>
              <Input
                type="datetime-local"
                value={formData.endTime}
                onChange={(e) => setFormData((prev) => ({ ...prev, endTime: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 p-4 bg-muted/50 rounded-lg">
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, consent: !!checked }))}
            />
            <Label htmlFor="consent" className="text-sm">
              I consent to NATPAC collecting this travel data for transportation planning research and analysis.
            </Label>
          </div>

          <Button type="submit" className="w-full" disabled={!formData.consent}>
            Log This Trip
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
