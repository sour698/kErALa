"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  MapPin,
  BarChart3,
  Target,
  Award,
  Globe,
  Palmtree,
  Building,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Project Director",
      department: "Transportation Planning",
      image: "/professional-indian-man.png",
    },
    {
      name: "Priya Nair",
      role: "Lead Developer",
      department: "Digital Innovation",
      image: "/professional-indian-woman.png",
    },
    {
      name: "Arjun Menon",
      role: "Data Analyst",
      department: "Research & Analytics",
      image: "/professional-indian-man-analyst.jpg",
    },
    {
      name: "Lakshmi Pillai",
      role: "UX Designer",
      department: "User Experience",
      image: "/professional-indian-woman-designer.jpg",
    },
  ]

  const achievements = [
    { number: "50,000+", label: "Trips Analyzed", icon: MapPin },
    { number: "25+", label: "Districts Covered", icon: Globe },
    { number: "15", label: "Years of Research", icon: Award },
    { number: "100+", label: "Research Papers", icon: BarChart3 },
  ]

  const objectives = [
    {
      title: "Transportation Planning",
      description: "Collect comprehensive travel data to improve Kerala's transportation infrastructure and planning.",
      icon: MapPin,
    },
    {
      title: "Tourism Development",
      description:
        "Promote Kerala's cultural heritage and tourism through AI-powered recommendations and cultural marketplace.",
      icon: Palmtree,
    },
    {
      title: "Data-Driven Insights",
      description: "Generate actionable insights from travel patterns to support policy decisions and urban planning.",
      icon: BarChart3,
    },
    {
      title: "Cultural Preservation",
      description: "Support local artisans and preserve Kerala's rich cultural heritage through digital marketplace.",
      icon: Award,
    },
  ]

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
                <h1 className="text-2xl font-bold text-foreground">About NATPAC</h1>
                <p className="text-muted-foreground">National Transportation Planning and Research Centre</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12 mb-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Transforming Kerala's Transportation Future
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              NATPAC (National Transportation Planning and Research Centre) is pioneering the use of AI and data
              analytics to revolutionize transportation planning in Kerala while celebrating our rich cultural heritage.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Transportation Planning
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                AI & Machine Learning
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Cultural Heritage
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Tourism Development
              </Badge>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">
                  To leverage cutting-edge technology and data analytics to create intelligent transportation solutions
                  that enhance mobility, reduce congestion, and promote sustainable development across Kerala while
                  preserving and promoting our unique cultural identity.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-secondary/10 rounded-full">
                    <Globe className="h-6 w-6 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">
                  To establish Kerala as a global leader in smart transportation planning and cultural tourism, creating
                  a seamless integration of traditional values with modern technology for the benefit of residents and
                  visitors alike.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Objectives */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-balance">Key Objectives</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((objective, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-accent/10 rounded-full">
                      <objective.icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">{objective.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-pretty">{objective.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16 bg-muted/30 rounded-lg p-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-balance">Our Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <achievement.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{achievement.number}</div>
                <div className="text-muted-foreground">{achievement.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-balance">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="font-semibold text-lg mb-1">{member.name}</h4>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.department}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* About NATPAC */}
        <section className="mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-chart-1/10 rounded-full">
                  <Building className="h-6 w-6 text-chart-1" />
                </div>
                <div>
                  <CardTitle className="text-2xl">About NATPAC</CardTitle>
                  <CardDescription>National Transportation Planning and Research Centre</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-pretty">
                Established in 2009, NATPAC is Kerala's premier institution for transportation planning and research. We
                are committed to developing innovative solutions that address the unique transportation challenges of
                Kerala while promoting sustainable development and cultural preservation.
              </p>
              <p className="text-muted-foreground text-pretty">
                Our multidisciplinary team combines expertise in transportation engineering, urban planning, data
                science, and cultural studies to create comprehensive solutions that serve both residents and the
                millions of tourists who visit God's Own Country each year.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>+91 471 2548 100</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>info@natpac.gov.in</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  <a href="https://natpac.gov.in" className="text-primary hover:underline">
                    natpac.gov.in
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <section className="text-center py-12 bg-primary/5 rounded-lg">
          <h3 className="text-2xl font-bold mb-4 text-balance">Join Our Mission</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Be part of Kerala's transportation revolution. Log your trips, explore AI recommendations, and help us build
            a smarter, more connected Kerala.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/log-trip">
              <Button size="lg">
                <MapPin className="mr-2 h-5 w-5" />
                Start Logging Trips
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="bg-transparent">
                <Mail className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
