
"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Star, ShieldCheck, Languages, Calendar } from "lucide-react"

export default function ToursPage() {
  const guides = [
    {
      id: "1",
      name: "Marco Silva",
      location: "Lisbon, Portugal",
      rating: 4.9,
      reviews: 124,
      languages: ["Portuguese", "English", "Spanish"],
      price: "$45/hr",
      specialty: "Historical Walk",
      avatar: "https://picsum.photos/seed/guide1/200/200"
    },
    {
      id: "2",
      name: "Yuki Tanaka",
      location: "Kyoto, Japan",
      rating: 5.0,
      reviews: 89,
      languages: ["Japanese", "English"],
      price: "$60/hr",
      specialty: "Temple Photography",
      avatar: "https://picsum.photos/seed/guide2/200/200"
    },
    {
      id: "3",
      name: "Elena Rossi",
      location: "Rome, Italy",
      rating: 4.8,
      reviews: 210,
      languages: ["Italian", "French", "English"],
      price: "$50/hr",
      specialty: "Culinary Tours",
      avatar: "https://picsum.photos/seed/guide3/200/200"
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
            <div className="space-y-4">
              <h1 className="text-3xl font-headline font-bold">Book a Local Tour Guide</h1>
              <p className="text-muted-foreground">Connect with verified locals for authentic experiences.</p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search location..." className="pl-10" />
                </div>
                <Button className="bg-primary">Find Guides</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {guides.map((guide) => (
                <Card key={guide.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all">
                  <CardHeader className="p-4 bg-muted/30">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                        <AvatarImage src={guide.avatar} />
                        <AvatarFallback>{guide.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg flex items-center">
                          {guide.name}
                          <ShieldCheck className="h-4 w-4 ml-2 text-secondary fill-secondary/10" />
                        </CardTitle>
                        <CardDescription className="flex items-center mt-1">
                          <MapPin className="h-3 w-3 mr-1" />
                          {guide.location}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center text-yellow-500 font-bold">
                        <Star className="h-4 w-4 mr-1 fill-current" />
                        {guide.rating}
                        <span className="text-muted-foreground font-normal ml-1">({guide.reviews})</span>
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {guide.specialty}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Languages className="h-3 w-3 mr-2" />
                        {guide.languages.join(", ")}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-2" />
                        Available this week
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex justify-between items-center">
                    <span className="text-lg font-bold text-primary">{guide.price}</span>
                    <Button variant="default" size="sm" className="bg-primary">Book Guide</Button>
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
