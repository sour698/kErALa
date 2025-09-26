"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, IndianRupee, Clock, Star } from "lucide-react"

interface QuickRecommendationProps {
  destination?: string
  budget?: number
  className?: string
}

export function QuickRecommendations({ destination, budget, className }: QuickRecommendationProps) {
  const [recommendations, setRecommendations] = useState([
    {
      name: "Munnar Tea Gardens",
      type: "Nature",
      cost: 500,
      rating: 4.8,
      duration: "3 hours",
      image: "/munnar-tea-gardens-kerala.jpg",
    },
    {
      name: "Backwater Cruise",
      type: "Experience",
      cost: 2500,
      rating: 4.9,
      duration: "Full day",
      image: "/alleppey-backwaters-kerala.jpg",
    },
    {
      name: "Spice Plantation Tour",
      type: "Cultural",
      cost: 800,
      rating: 4.6,
      duration: "2 hours",
      image: "/kerala-spice-plantation.jpg",
    },
  ])

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Sparkles className="mr-2 h-5 w-5 text-primary" />
          AI Quick Picks
        </CardTitle>
        <CardDescription>Instant recommendations based on popular choices</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 border rounded-lg hover:shadow-sm transition-shadow"
            >
              <img src={rec.image || "/placeholder.svg"} alt={rec.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <h4 className="font-medium">{rec.name}</h4>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                  <Badge variant="outline" className="text-xs">
                    {rec.type}
                  </Badge>
                  <span className="flex items-center">
                    <IndianRupee className="h-3 w-3 mr-1" />₹{rec.cost}
                  </span>
                  <span className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {rec.duration}
                  </span>
                  <span className="flex items-center">
                    <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                    {rec.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          <Sparkles className="mr-2 h-4 w-4" />
          Get More AI Recommendations
        </Button>
      </CardContent>
    </Card>
  )
}
