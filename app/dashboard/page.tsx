"use client"
import { useState, useEffect, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts"
import {
  ArrowLeft,
  Users,
  MapPin,
  TrendingUp,
  Car,
  Bus,
  Bike,
  Footprints,
  Download,
  Filter,
  BarChart3,
  RefreshCw,
  BookOpen,
  Star,
  User,
  Mail,
  Route,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface Traveler {
  id: string
  name: string
  age: string
  relationship: string
}

interface TripData {
  id: string
  tripNumber: string
  user?: {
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
  travelers: Traveler[]
  purpose: string
  notes: string
  consent: boolean
  timestamp: string
  distance?: number
  originCoords?: { lat: number; lng: number }
  destinationCoords?: { lat: number; lng: number }
  autoDetected?: {
    location: boolean
    time: boolean
  }
}

interface DiaryEntry {
  id: string
  tripId: string
  userId?: string
  userName?: string
  userEmail?: string
  title: string
  content: string
  rating: number
  photos: string[]
  highlights: string[]
  recommendations: string
  timestamp: string
  location: string
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

const modeIcons = {
  car: Car,
  bus: Bus,
  bike: Bike,
  bicycle: Bike,
  walking: Footprints,
  "auto rickshaw": Car,
  auto: Car,
  train: Bus,
  taxi: Car,
  motorcycle: Bike,
  boat: Bus,
  flight: Bus,
}

// Enhanced helper function to safely convert any value to a string
const safeToString = (value: any): string => {
  try {
    if (value === null || value === undefined) {
      return "";
    }
    
    if (typeof value === 'string') {
      return value;
    }
    
    if (typeof value === 'number' || typeof value === 'boolean') {
      return String(value);
    }
    
    if (typeof value === 'object') {
      // Handle user objects with name property
      if (value.name !== undefined) return String(value.name);
      if (value.email !== undefined) return String(value.email);
      if (value.id !== undefined) return String(value.id);
      
      // For arrays, join them
      if (Array.isArray(value)) {
        return value.map(item => safeToString(item)).join(', ');
      }
      
      // For other objects, return a safe representation
      return "[Object]";
    }
    
    // For all other types, use String conversion
    return String(value);
  } catch (e) {
    console.error("Error in safeToString:", e, value);
    return "Invalid value";
  }
};

// Helper function to safely get user display name
const getUserDisplayName = (user: any): string => {
  if (!user || typeof user !== 'object') {
    return "Unknown User";
  }
  
  if (user.name && typeof user.name === 'string') {
    return user.name;
  }
  
  if (user.email && typeof user.email === 'string') {
    return user.email.split('@')[0]; // Use part before @ as fallback
  }
  
  return "Unknown User";
};

// Helper function to safely get user email
const getUserEmail = (user: any): string => {
  if (!user || typeof user !== 'object') {
    return "";
  }
  
  if (user.email && typeof user.email === 'string') {
    return user.email;
  }
  
  return "";
};

// Helper function to calculate total travelers from travelers array
const calculateTotalTravelers = (travelers: any): number => {
  if (Array.isArray(travelers)) {
    return travelers.length + 1; // +1 for the main user
  }
  
  if (typeof travelers === 'number') {
    return travelers;
  }
  
  return 1; // Default to 1 if invalid data
};

const DashboardPage = () => {
  const router = useRouter();
  const [trips, setTrips] = useState<TripData[]>([])
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([])
  const [dateRange, setDateRange] = useState("7")
  const [selectedMode, setSelectedMode] = useState("all")
  const [isLoading, setIsLoading] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  // Check if we're in the browser
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Memoized functions to prevent recreation on every render
  const loadTrips = useCallback(() => {
    if (!isMounted) return
    
    try {
      const savedTrips = typeof window !== 'undefined' ? localStorage.getItem("keralaTrips") : null
      if (savedTrips) {
        const parsedTrips = JSON.parse(savedTrips)
        const processedTrips = parsedTrips.map((trip: any) => ({
          ...trip,
          travelers: Array.isArray(trip.travelers) ? trip.travelers : [],
          totalTravelers: calculateTotalTravelers(trip.travelers),
          purpose: safeToString(trip.purpose) || "other",
          timestamp: safeToString(trip.timestamp) || safeToString(trip.createdAt) || new Date().toISOString(),
          mode: safeToString(trip.mode).toLowerCase() || "car",
          origin: safeToString(trip.origin),
          destination: safeToString(trip.destination),
          tripNumber: safeToString(trip.tripNumber),
          startTime: safeToString(trip.startTime),
          endTime: safeToString(trip.endTime),
          notes: safeToString(trip.notes),
          distance: typeof trip.distance === 'number' ? trip.distance : null,
          originCoords: trip.originCoords || null,
          destinationCoords: trip.destinationCoords || null,
          // Ensure user object is properly formatted
          user: trip.user && typeof trip.user === 'object' 
            ? {
                id: safeToString(trip.user.id),
                name: safeToString(trip.user.name),
                email: safeToString(trip.user.email),
                phone: trip.user.phone ? safeToString(trip.user.phone) : undefined
              }
            : undefined
        }))
        setTrips(processedTrips)
      } else {
        setTrips([])
      }
    } catch (error) {
      console.error("Error loading trips:", error)
      setTrips([])
    }
  }, [isMounted])

  const loadDiaryEntries = useCallback(() => {
    if (!isMounted) return
    
    try {
      const savedEntries = typeof window !== 'undefined' ? localStorage.getItem("keralaDiaryEntries") : null
      if (savedEntries) {
        const parsedEntries = JSON.parse(savedEntries)
        // Process entries to ensure all values are properly formatted
        const processedEntries = parsedEntries.map((entry: any) => {
          // Process highlights to ensure they're all strings
          const processedHighlights = Array.isArray(entry.highlights) 
            ? entry.highlights.map((h: any) => safeToString(h)).filter((h: string) => h.length > 0)
            : [];
          
          return {
            ...entry,
            id: safeToString(entry.id),
            tripId: safeToString(entry.tripId),
            userId: entry.userId ? safeToString(entry.userId) : undefined,
            userName: entry.userName ? safeToString(entry.userName) : undefined,
            userEmail: entry.userEmail ? safeToString(entry.userEmail) : undefined,
            title: safeToString(entry.title),
            content: safeToString(entry.content),
            location: safeToString(entry.location),
            recommendations: safeToString(entry.recommendations),
            highlights: processedHighlights,
            photos: Array.isArray(entry.photos) ? entry.photos.map((p: any) => safeToString(p)) : [],
            timestamp: safeToString(entry.timestamp),
            rating: Number(entry.rating) || 0
          };
        })
        setDiaryEntries(processedEntries)
      } else {
        setDiaryEntries([])
      }
    } catch (error) {
      console.error("Error loading diary entries:", error)
      setDiaryEntries([])
    }
  }, [isMounted])

  // Combined data loading function
  const loadData = useCallback(() => {
    if (!isMounted) return
    
    setIsLoading(true)
    loadTrips()
    loadDiaryEntries()
    setIsLoading(false)
  }, [isMounted, loadTrips, loadDiaryEntries])

  // Initialize data loading
  useEffect(() => {
    if (!isMounted) return
    
    loadData()
  }, [isMounted, loadData])

  // Set up event listeners and refresh interval
  useEffect(() => {
    if (!isMounted || typeof window === 'undefined') return

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "keralaTrips" || e.key === "keralaDiaryEntries") {
        loadData()
      }
    }

    const handleTripAdded = () => {
      loadTrips()
    }

    const handleDiaryUpdated = () => {
      loadDiaryEntries()
    }

    // Add event listeners
    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("tripAdded", handleTripAdded)
    window.addEventListener("diaryUpdated", handleDiaryUpdated)

    // Set up refresh interval
    const interval = setInterval(() => {
      loadData()
    }, 10000)

    // Cleanup function
    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("tripAdded", handleTripAdded)
      window.removeEventListener("diaryUpdated", handleDiaryUpdated)
      clearInterval(interval)
    }
  }, [isMounted, loadData, loadTrips, loadDiaryEntries])

  // Filter trips based on date range and mode
  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      try {
        const tripDate = new Date(trip.timestamp)
        const now = new Date()
        const daysAgo = new Date(now.getTime() - Number.parseInt(dateRange) * 24 * 60 * 60 * 1000)
        const dateMatch = tripDate >= daysAgo
        const modeMatch = selectedMode === "all" || trip.mode === selectedMode
        return dateMatch && modeMatch
      } catch (error) {
        console.error("Error filtering trip:", trip, error)
        return false
      }
    })
  }, [trips, dateRange, selectedMode])

  // Analytics calculations - memoized for performance
  const analyticsData = useMemo(() => {
    const totalTrips = filteredTrips.length
    const totalTravelers = filteredTrips.reduce((sum, trip) => sum + calculateTotalTravelers(trip.travelers), 0)
    const uniqueOrigins = new Set(filteredTrips.map((trip) => trip.origin)).size
    const uniqueDestinations = new Set(filteredTrips.map((trip) => trip.destination)).size
    const totalUsers = new Set(trips.filter((trip) => trip.user?.email).map((trip) => trip.user!.email)).size
    const usersWithDiaries = new Set(diaryEntries.filter((entry) => entry.userEmail).map((entry) => entry.userEmail)).size
    const totalDistance = filteredTrips.reduce((sum, trip) => sum + (trip.distance || 0), 0)

    // Mode distribution
    const modeDistribution = filteredTrips.reduce(
      (acc, trip) => {
        const mode = trip.mode || "unknown"
        acc[mode] = (acc[mode] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    const modeChartData = Object.entries(modeDistribution).map(([mode, count]) => ({
      mode: mode.charAt(0).toUpperCase() + mode.slice(1),
      count,
      percentage: totalTrips > 0 ? ((count / totalTrips) * 100).toFixed(1) : "0",
    }))

    // Popular routes
    const routeDistribution = filteredTrips.reduce(
      (acc, trip) => {
        const route = `${trip.origin} → ${trip.destination}`
        acc[route] = (acc[route] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    const popularRoutes = Object.entries(routeDistribution)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([route, count]) => ({ route, count }))

    // Time distribution
    const timeDistribution = filteredTrips.reduce(
      (acc, trip) => {
        try {
          const hour = new Date(trip.startTime).getHours()
          const timeSlot = `${hour.toString().padStart(2, "0")}:00`
          acc[timeSlot] = (acc[timeSlot] || 0) + 1
        } catch (error) {
          console.error("Error processing trip time:", trip.startTime)
        }
        return acc
      },
      {} as Record<string, number>,
    )
    const timeChartData = Object.entries(timeDistribution)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([time, count]) => ({ time, count }))

    // Daily trends
    const dailyTrends = filteredTrips.reduce(
      (acc, trip) => {
        try {
          const date = new Date(trip.timestamp).toLocaleDateString()
          acc[date] = (acc[date] || 0) + 1
        } catch (error) {
          console.error("Error processing trip timestamp:", trip.timestamp)
        }
        return acc
      },
      {} as Record<string, number>,
    )
    const trendChartData = Object.entries(dailyTrends)
      .sort(([a], [b]) => {
        try {
          return new Date(a).getTime() - new Date(b).getTime()
        } catch {
          return 0
        }
      })
      .map(([date, count]) => ({ date, count }))

    // Purpose distribution
    const purposeDistribution = filteredTrips.reduce(
      (acc, trip) => {
        const purpose = trip.purpose || "other"
        acc[purpose] = (acc[purpose] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    const purposeChartData = Object.entries(purposeDistribution).map(([purpose, count]) => ({
      purpose: purpose.charAt(0).toUpperCase() + purpose.slice(1),
      count,
    }))

    return {
      totalTrips,
      totalTravelers,
      uniqueOrigins,
      uniqueDestinations,
      totalUsers,
      usersWithDiaries,
      totalDistance,
      modeChartData,
      popularRoutes,
      timeChartData,
      trendChartData,
      purposeChartData,
    }
  }, [filteredTrips, trips, diaryEntries])

  const exportData = useCallback(() => {
    try {
      const csvContent = [
        "Trip Number,Origin,Destination,Mode,Start Time,End Time,Travelers,Purpose,Distance (km),Timestamp",
        ...filteredTrips.map((trip) =>
          [
            trip.tripNumber,
            trip.origin,
            trip.destination,
            trip.mode,
            trip.startTime,
            trip.endTime,
            calculateTotalTravelers(trip.travelers),
            trip.purpose,
            trip.distance || 0,
            trip.timestamp,
          ].join(","),
        ),
      ].join("\n")
      const blob = new Blob([csvContent], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `kerala-trip-data-${new Date().toISOString().split("T")[0]}.csv`
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error exporting data:", error)
    }
  }, [filteredTrips])

  // Navigation handlers
  const handleBackToHome = () => {
    router.push("/");
  };

  const handleTravelDiary = () => {
    router.push("/diary");
  };

  // Don't render until mounted to prevent hydration issues
  if (!isMounted) {
    return null
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button variant="ghost" size="sm" className="text-xs sm:text-sm" onClick={handleBackToHome}>
                <ArrowLeft className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Back to Home</span>
                <span className="sm:hidden">Back</span>
              </Button>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-foreground">NATPAC Analytics</h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                  Transportation planning data insights
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={loadData} size="sm" className="text-xs sm:text-sm bg-transparent">
                <RefreshCw className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              <Button variant="outline" onClick={exportData} size="sm" className="text-xs sm:text-sm bg-transparent">
                <Download className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Export Data</span>
                <span className="sm:hidden">Export</span>
              </Button>
              <Button variant="outline" size="sm" className="text-xs sm:text-sm bg-transparent" onClick={handleTravelDiary}>
                <BookOpen className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                Travel Diary
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="mb-4 p-3 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Data Status:</strong> {trips.length} total trips loaded, {filteredTrips.length} matching current
            filters
            {analyticsData.totalDistance > 0 && `, ${analyticsData.totalDistance.toFixed(1)} km total distance`}
            {diaryEntries.length > 0 && `, ${diaryEntries.length} diary entries`}
            {trips.length === 0 && " - No trip data found. Start logging trips to see analytics."}
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-6 sm:mb-8">
          <div className="flex items-center space-x-2">
            <Filter className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            <span className="text-xs sm:text-sm font-medium">Filters:</span>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-full sm:w-40 text-xs sm:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
                <SelectItem value="365">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedMode} onValueChange={setSelectedMode}>
              <SelectTrigger className="w-full sm:w-40 text-xs sm:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modes</SelectItem>
                <SelectItem value="car">Car</SelectItem>
                <SelectItem value="bus">Bus</SelectItem>
                <SelectItem value="bike">Bike</SelectItem>
                <SelectItem value="bicycle">Bicycle</SelectItem>
                <SelectItem value="walking">Walking</SelectItem>
                <SelectItem value="auto rickshaw">Auto Rickshaw</SelectItem>
                <SelectItem value="train">Train</SelectItem>
                <SelectItem value="taxi">Taxi</SelectItem>
                <SelectItem value="motorcycle">Motorcycle</SelectItem>
                <SelectItem value="boat">Boat</SelectItem>
                <SelectItem value="flight">Flight</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Trips</CardTitle>
              <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{analyticsData.totalTrips.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {dateRange === "7" ? "Last 7 days" : `Last ${dateRange} days`}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Travelers</CardTitle>
              <Users className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{analyticsData.totalTravelers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Avg {analyticsData.totalTrips > 0 ? (analyticsData.totalTravelers / analyticsData.totalTrips).toFixed(1) : 0} per trip
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Distance</CardTitle>
              <Route className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{analyticsData.totalDistance.toFixed(0)} km</div>
              <p className="text-xs text-muted-foreground">
                {analyticsData.totalTrips > 0 ? (analyticsData.totalDistance / analyticsData.totalTrips).toFixed(1) : 0} km avg
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Unique Users</CardTitle>
              <User className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{analyticsData.totalUsers}</div>
              <p className="text-xs text-muted-foreground">{analyticsData.usersWithDiaries} with diary entries</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Unique Origins</CardTitle>
              <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{analyticsData.uniqueOrigins}</div>
              <p className="text-xs text-muted-foreground">Different starting points</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Unique Destinations</CardTitle>
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{analyticsData.uniqueDestinations}</div>
              <p className="text-xs text-muted-foreground">Different endpoints</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Charts */}
        <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 text-xs sm:text-sm">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">
              Overview
            </TabsTrigger>
            <TabsTrigger value="routes" className="text-xs sm:text-sm">
              Routes
            </TabsTrigger>
            <TabsTrigger value="timing" className="text-xs sm:text-sm">
              Timing
            </TabsTrigger>
            <TabsTrigger value="trends" className="text-xs sm:text-sm">
              Trends
            </TabsTrigger>
            <TabsTrigger value="diary" className="text-xs sm:text-sm">
              Diary
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Mode Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm sm:text-base">Transportation Mode Distribution</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Breakdown of travel modes used</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={analyticsData.modeChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ mode, percentage }: any) => `${mode} (${percentage}%)`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {analyticsData.modeChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              {/* Purpose Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm sm:text-base">Trip Purpose Analysis</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Why people are traveling</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={analyticsData.purposeChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="purpose" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#0088FE" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="routes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Popular Routes</CardTitle>
                <CardDescription>Most frequently traveled origin-destination pairs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.popularRoutes.length > 0 ? (
                    analyticsData.popularRoutes.map((route, index) => (
                      <div key={route.route} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center">
                            {index + 1}
                          </Badge>
                          <span className="font-medium">{route.route}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">{route.count} trips</span>
                          <div className="w-20 bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{
                                width: `${(route.count / Math.max(...analyticsData.popularRoutes.map((r) => r.count))) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No route data available</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="timing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Trip Timing Distribution</CardTitle>
                <CardDescription>When people start their trips throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={analyticsData.timeChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="count" stroke="#0088FE" fill="#0088FE" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Trip Trends</CardTitle>
                <CardDescription>Trip volume over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={analyticsData.trendChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#0088FE" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="diary" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Travel Diary Entries
                </CardTitle>
                <CardDescription>User experiences and travel stories linked to their trips</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {diaryEntries.length > 0 ? (
                    diaryEntries.slice(0, 5).map((entry) => {
                      const relatedTrip = trips.find((trip) => trip.id === entry.tripId)
                      return (
                        <div key={entry.id} className="border rounded-lg p-4 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{entry.title}</h4>
                              <p className="text-sm text-muted-foreground flex items-center space-x-2">
                                <MapPin className="h-3 w-3" />
                                <span>{entry.location}</span>
                                <span>•</span>
                                <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                                {entry.userName && (
                                  <>
                                    <span>•</span>
                                    <User className="h-3 w-3" />
                                    <span>{entry.userName}</span>
                                  </>
                                )}
                              </p>
                            </div>
                            <div className="flex">
                              {Array.from({ length: entry.rating }).map((_, i) => (
                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-foreground/80 line-clamp-2">{entry.content}</p>
                          {entry.highlights.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {entry.highlights.slice(0, 3).map((highlight, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {highlight}
                                </Badge>
                              ))}
                              {entry.highlights.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{entry.highlights.length - 3} more
                                </Badge>
                              )}
                            </div>
                          )}
                          {relatedTrip && (
                            <div className="text-xs text-muted-foreground space-y-1">
                              <p>
                                Trip: {relatedTrip.tripNumber} - {relatedTrip.origin} → {relatedTrip.destination}
                                {relatedTrip.distance && ` (${relatedTrip.distance.toFixed(1)} km)`}
                              </p>
                              {relatedTrip.user && (
                                <p className="flex items-center space-x-1">
                                  <Mail className="h-3 w-3" />
                                  <span>{getUserEmail(relatedTrip.user)}</span>
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No diary entries yet</p>
                      <p className="text-sm">Users haven't shared their travel experiences</p>
                      <Button variant="outline" className="mt-4 bg-transparent" onClick={handleTravelDiary}>
                        <BookOpen className="mr-2 h-4 w-4" />
                        Write First Entry
                      </Button>
                    </div>
                  )}
                  {diaryEntries.length > 5 && (
                    <div className="text-center">
                      <Button variant="outline" onClick={handleTravelDiary}>View All {diaryEntries.length} Entries</Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        {/* Recent Trips Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm sm:text-base">Recent Trip Data</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Latest trip submissions with user information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-1 sm:p-2">Trip #</th>
                    <th className="text-left p-1 sm:p-2 hidden sm:table-cell">User</th>
                    <th className="text-left p-1 sm:p-2">Route</th>
                    <th className="text-left p-1 sm:p-2">Mode</th>
                    <th className="text-left p-1 sm:p-2">Travelers</th>
                    <th className="text-left p-1 sm:p-2">Distance</th>
                    <th className="text-left p-1 sm:p-2 hidden sm:table-cell">Purpose</th>
                    <th className="text-left p-1 sm:p-2">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTrips.slice(0, 10).map((trip) => {
                    const ModeIcon = modeIcons[trip.mode as keyof typeof modeIcons] || Car
                    return (
                      <tr key={trip.id} className="border-b hover:bg-muted/50">
                        <td className="p-1 sm:p-2 font-mono text-xs">{trip.tripNumber}</td>
                        <td className="p-1 sm:p-2 hidden sm:table-cell">
                          {trip.user ? (
                            <div className="text-xs">
                              <div className="font-medium truncate max-w-[100px]">{getUserDisplayName(trip.user)}</div>
                              <div className="text-muted-foreground truncate max-w-[100px]">{getUserEmail(trip.user)}</div>
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-xs">No user data</span>
                          )}
                        </td>
                        <td className="p-1 sm:p-2">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-1 text-xs">
                            <span className="truncate max-w-[60px] sm:max-w-none">{trip.origin}</span>
                            <span className="text-muted-foreground hidden sm:inline">→</span>
                            <span className="truncate max-w-[60px] sm:max-w-none">{trip.destination}</span>
                          </div>
                        </td>
                        <td className="p-1 sm:p-2">
                          <div className="flex items-center space-x-1 sm:space-x-2">
                            <ModeIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="capitalize text-xs hidden sm:inline">{trip.mode}</span>
                          </div>
                        </td>
                        <td className="p-1 sm:p-2 text-center">{calculateTotalTravelers(trip.travelers)}</td>
                        <td className="p-1 sm:p-2 text-center text-xs">
                          {trip.distance ? `${trip.distance.toFixed(1)} km` : 'N/A'}
                        </td>
                        <td className="p-1 sm:p-2 hidden sm:table-cell">
                          <Badge variant="outline" className="text-xs">
                            {trip.purpose || "other"}
                          </Badge>
                        </td>
                        <td className="p-1 sm:p-2 text-xs text-muted-foreground">
                          {new Date(trip.timestamp).toLocaleDateString()}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {filteredTrips.length === 0 && (
                <div className="text-center py-6 sm:py-8 text-muted-foreground">
                  <BarChart3 className="h-8 w-8 sm:h-12 sm:w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-sm sm:text-base">No trip data available</p>
                  <p className="text-xs sm:text-sm">Start logging trips to see analytics</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage