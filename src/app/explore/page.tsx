"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { TrendingSidebar } from "@/components/social/TrendingSidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Search, MapPin, Star, Compass, Palmtree, Mountain, Building2, Utensils, Camera, CloudSun, Wind, Navigation } from "lucide-react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { LocationAssistant } from "@/components/social/LocationAssistant"

export default function ExplorePage() {
  const [userCoords, setUserCoords] = React.useState<{ lat: number; lon: number } | null>(null)

  React.useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude })
      })
    }
  }, [])

  const categories = [
    { name: "Nature", icon: Mountain, color: "bg-green-100 text-green-700" },
    { name: "Beaches", icon: Palmtree, color: "bg-blue-100 text-blue-700" },
    { name: "Cities", icon: Building2, color: "bg-purple-100 text-purple-700" },
    { name: "Food", icon: Utensils, color: "bg-orange-100 text-orange-700" },
    { name: "Photography", icon: Camera, color: "bg-pink-100 text-pink-700" },
  ]

  const attractions = [
    {
      id: "1",
      name: "Santorini Oia",
      city: "Santorini",
      country: "Greece",
      rating: 4.9,
      imageUrl: "https://picsum.photos/seed/santorini/600/400",
      description: "Iconic white buildings and blue domes overlooking the Aegean Sea.",
      coords: { lat: 36.4618, lon: 25.3753 },
      weather: "Sunny, 24°C"
    },
    {
      id: "2",
      name: "Fushimi Inari Shrine",
      city: "Kyoto",
      country: "Japan",
      rating: 4.8,
      imageUrl: "https://picsum.photos/seed/kyoto/600/400",
      description: "Thousands of vermilion torii gates winding through a wooded forest.",
      coords: { lat: 34.9671, lon: 135.7727 },
      weather: "Clear, 18°C"
    },
    {
      id: "3",
      name: "Machu Picchu",
      city: "Cusco Region",
      country: "Peru",
      rating: 5.0,
      imageUrl: "https://picsum.photos/seed/peru/600/400",
      description: "A 15th-century Inca citadel located in the Eastern Cordillera of southern Peru.",
      coords: { lat: -13.1631, lon: -72.5450 },
      weather: "Cloudy, 15°C"
    },
    {
      id: "4",
      name: "Grand Canyon",
      city: "Arizona",
      country: "USA",
      rating: 4.9,
      imageUrl: "https://picsum.photos/seed/canyon/600/400",
      description: "Immense canyon carved by the Colorado River, known for its layered red rock.",
      coords: { lat: 36.0544, lon: -112.1401 },
      weather: "Dry, 28°C"
    }
  ]

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371 // km
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return Math.round(R * c)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex gap-8 relative">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 py-6 lg:ml-64 xl:mr-80 w-full">
            <div className="space-y-8">
              <div className="relative rounded-2xl overflow-hidden h-[300px] flex items-center justify-center">
                <Image 
                  src="https://picsum.photos/seed/explore-hero/1200/400" 
                  alt="Explore" 
                  fill 
                  className="object-cover brightness-[0.7]"
                  data-ai-hint="scenic landscape"
                />
                <div className="relative z-10 w-full max-w-xl px-6 text-center space-y-4">
                  <h1 className="text-3xl md:text-4xl font-headline font-bold text-white drop-shadow-md">
                    Where to next?
                  </h1>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      placeholder="Search by city, attraction or country..." 
                      className="h-14 pl-12 bg-white/95 border-none shadow-xl text-lg focus-visible:ring-primary rounded-xl"
                    />
                    <Button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 rounded-lg">
                      Search
                    </Button>
                  </div>
                </div>
              </div>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-headline font-bold flex items-center">
                    <Compass className="h-5 w-5 mr-2 text-primary" />
                    Browse by Category
                  </h2>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {categories.map((cat) => (
                    <Button 
                      key={cat.name} 
                      variant="outline" 
                      className="flex-shrink-0 h-24 w-32 flex-col gap-2 hover:border-primary hover:bg-primary/5 transition-all"
                    >
                      <div className={`p-2 rounded-full ${cat.color}`}>
                        <cat.icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-semibold">{cat.name}</span>
                    </Button>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-headline font-bold">Trending Destinations</h2>
                  <Button variant="link" className="text-primary font-semibold">View All</Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {attractions.map((attr) => (
                    <Card key={attr.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <div className="relative aspect-video">
                        <Image 
                          src={attr.imageUrl} 
                          alt={attr.name} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 500px"
                        />
                        <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
                          <Badge className="bg-white/90 text-primary hover:bg-white/100 backdrop-blur-sm border-none shadow-sm font-bold">
                            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                            {attr.rating}
                          </Badge>
                          <Badge variant="secondary" className="bg-black/60 text-white backdrop-blur-sm border-none text-[10px]">
                            <CloudSun className="h-3 w-3 mr-1" />
                            {attr.weather}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{attr.name}</h3>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3 mr-1 text-primary" />
                              {attr.city}, {attr.country}
                            </div>
                          </div>
                          {userCoords && (
                            <div className="text-right">
                              <Badge variant="outline" className="text-[10px] font-medium border-primary/20 text-primary">
                                <Navigation className="h-2.5 w-2.5 mr-1" />
                                {calculateDistance(userCoords.lat, userCoords.lon, attr.coords.lat, attr.coords.lon).toLocaleString()} km away
                              </Badge>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                          {attr.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="bg-primary/5 rounded-2xl p-8 text-center space-y-4">
                <h2 className="text-2xl font-headline font-bold text-primary">Can't decide?</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Let our AI Travel Assistant recommend the perfect spot based on your current vibe.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 px-8">
                      Open AI Guide
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>AI Travel Assistant</DialogTitle>
                      <DialogDescription>
                        Share your mood and preferred activities for personalized suggestions.
                      </DialogDescription>
                    </DialogHeader>
                    <LocationAssistant />
                  </DialogContent>
                </Dialog>
              </section>
            </div>
          </div>

          <TrendingSidebar />
        </div>
      </main>

      <div className="h-20 md:hidden" />
    </div>
  )
}
