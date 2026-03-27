"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Star, ShieldCheck, Languages, Calendar, MessageSquareQuote, UserPlus, Download, Map as MapIcon, WifiOff } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import Link from "next/link"
import Image from "next/image"

export default function ToursPage() {
  const guides = [
    {
      id: "1",
      name: "Marco Silva",
      location: "Lisbon, Portugal",
      rating: 4.9,
      reviewsCount: 124,
      languages: ["Portuguese", "English", "Spanish"],
      price: "$45/hr",
      specialty: "Historical Walk",
      avatar: "https://picsum.photos/seed/guide1/200/200",
      reviews: [
        { id: "r1", user: "Jane D.", rating: 5, comment: "Marco was incredibly knowledgeable about Lisbon's history. Highly recommend!" },
        { id: "r2", user: "Tom S.", rating: 4, comment: "Great tour, a bit long but worth every minute." }
      ]
    },
    {
      id: "2",
      name: "Yuki Tanaka",
      location: "Kyoto, Japan",
      rating: 5.0,
      reviewsCount: 89,
      languages: ["Japanese", "English"],
      price: "$60/hr",
      specialty: "Temple Photography",
      avatar: "https://picsum.photos/seed/guide2/200/200",
      reviews: [
        { id: "r3", user: "Alice K.", rating: 5, comment: "Yuki knows all the secret spots for photos. My Instagram has never looked better!" }
      ]
    },
    {
      id: "3",
      name: "Elena Rossi",
      location: "Rome, Italy",
      rating: 4.8,
      reviewsCount: 210,
      languages: ["Italian", "French", "English"],
      price: "$50/hr",
      specialty: "Culinary Tours",
      avatar: "https://picsum.photos/seed/guide3/200/200",
      reviews: [
        { id: "r4", user: "Bob M.", rating: 5, comment: "Best pasta I've ever had in my life. Elena is a gem." }
      ]
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto py-8">
        <div className="flex gap-8">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 space-y-8 lg:ml-64">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-headline font-bold">Book a Local Tour Guide</h1>
                <p className="text-muted-foreground">Connect with verified locals for authentic experiences and real ratings.</p>
              </div>
              <Button className="bg-secondary hover:bg-secondary/90 text-white font-bold" asChild>
                <Link href="/tours/register">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Become a Guide
                </Link>
              </Button>
            </div>

            {/* Offline Map Promo Card */}
            <Card className="bg-primary text-primary-foreground overflow-hidden border-none shadow-lg">
              <div className="flex flex-col md:flex-row items-center">
                <div className="p-8 flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <MapIcon className="h-6 w-6" />
                    <h2 className="text-2xl font-bold">Offline Adventure Maps</h2>
                  </div>
                  <p className="text-primary-foreground/80 max-w-md">
                    Traveling to remote areas? Download our high-resolution maps to your device and never lose your way, even without network coverage.
                  </p>
                  <div className="flex items-center gap-4">
                    <Button variant="secondary" className="font-bold">
                      <Download className="h-4 w-4 mr-2" />
                      Download Regional Map
                    </Button>
                    <div className="flex items-center text-xs opacity-70">
                      <WifiOff className="h-4 w-4 mr-1" />
                      Works 100% Offline
                    </div>
                  </div>
                </div>
                <div className="relative h-48 w-full md:w-64 md:h-full min-h-[200px]">
                  <Image 
                    src="https://picsum.photos/seed/map/400/300" 
                    alt="Map Preview" 
                    fill 
                    className="object-cover opacity-50"
                  />
                </div>
              </div>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search location (e.g. Rome, Tokyo)..." className="pl-10 h-11" />
              </div>
              <Button className="bg-primary h-11 px-8 font-bold">Find Guides</Button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {guides.map((guide) => (
                <Card key={guide.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all flex flex-col">
                  <CardHeader className="p-6 bg-muted/30">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-20 w-20 border-2 border-white shadow-sm">
                        <AvatarImage src={guide.avatar} />
                        <AvatarFallback>{guide.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl flex items-center">
                            {guide.name}
                            <ShieldCheck className="h-5 w-5 ml-2 text-secondary fill-secondary/10" />
                          </CardTitle>
                          <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                            {guide.specialty}
                          </Badge>
                        </div>
                        <CardDescription className="flex items-center mt-2 text-sm">
                          <MapPin className="h-4 w-4 mr-1 text-primary" />
                          {guide.location}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 flex-1 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground">Languages</p>
                        <div className="flex items-center text-sm font-medium">
                          <Languages className="h-4 w-4 mr-2 text-primary" />
                          {guide.languages.join(", ")}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground">Availability</p>
                        <div className="flex items-center text-sm font-medium text-green-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          Immediate
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold flex items-center">
                          <MessageSquareQuote className="h-4 w-4 mr-2 text-primary" />
                          Latest Reviews
                        </h4>
                        <div className="flex items-center text-yellow-500 font-bold text-sm">
                          <Star className="h-4 w-4 mr-1 fill-current" />
                          {guide.rating}
                          <span className="text-muted-foreground font-normal ml-1">({guide.reviewsCount})</span>
                        </div>
                      </div>
                      <ScrollArea className="h-24 rounded-md border p-3 bg-muted/20">
                        <div className="space-y-4">
                          {guide.reviews.map((rev) => (
                            <div key={rev.id} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold">{rev.user}</span>
                                <div className="flex items-center">
                                  {[...Array(rev.rating)].map((_, i) => (
                                    <Star key={i} className="h-2 w-2 fill-yellow-500 text-yellow-500" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs italic text-muted-foreground">"{rev.comment}"</p>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex justify-between items-center border-t mt-auto">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground">Starting from</span>
                      <span className="text-2xl font-bold text-primary">{guide.price}</span>
                    </div>
                    <Button className="bg-primary px-10 h-12 text-base font-bold">Book Guide</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
