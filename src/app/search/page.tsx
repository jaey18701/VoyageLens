
"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search as SearchIcon, MapPin, User as UserIcon, Star, Hash, UserCheck, Compass, Loader2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useCollection } from "@/firebase"
import { collection, query, where, limit } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import { useMemoFirebase } from "@/firebase"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isSearching, setIsSearching] = React.useState(false)
  const { firestore } = useFirebase()

  // Mock results for the demo since we don't have a real-time full-text search engine
  const people = [
    { id: "u1", name: "Alex Travel", handle: "alextraveller", avatar: "https://picsum.photos/seed/user3/100/100", bio: "Exploring the hidden gems of Europe." },
    { id: "u2", name: "Sarah Wander", handle: "sarahw", avatar: "https://picsum.photos/seed/user4/100/100", bio: "Lifestyle and travel photographer." },
    { id: "u3", name: "Julian Explorer", handle: "julian_exp", avatar: "https://picsum.photos/seed/user10/100/100", bio: "Mountain climber and nature lover." },
  ]

  const places = [
    { id: "p1", name: "Santorini Oia", location: "Greece", rating: 4.9, image: "https://picsum.photos/seed/santorini/400/300" },
    { id: "p2", name: "Kyoto Temples", location: "Japan", rating: 5.0, image: "https://picsum.photos/seed/kyoto/400/300" },
    { id: "p3", name: "Banff Park", location: "Canada", rating: 4.8, image: "https://picsum.photos/seed/banff/400/300" },
  ]

  const guides = [
    { id: "g1", name: "Marco Silva", location: "Lisbon, Portugal", specialty: "History", rating: 4.9, avatar: "https://picsum.photos/seed/guide1/200/200" },
    { id: "g2", name: "Yuki Tanaka", location: "Kyoto, Japan", specialty: "Photography", rating: 5.0, avatar: "https://picsum.photos/seed/guide2/200/200" },
  ]

  const tags = ["SummerInItaly", "KyotoCherryBlossom", "BackpackingEurope", "HiddenGems", "SoloTravelTips"]

  const filteredPeople = people.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.handle.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredPlaces = places.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredGuides = guides.filter(g => 
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    g.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredTags = tags.filter(t => t.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setTimeout(() => setIsSearching(false), 800)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto py-6">
        <div className="flex gap-8">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 lg:ml-64 max-w-4xl space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl font-headline font-bold">Search VoyageLens</h1>
              <form onSubmit={handleSearch} className="relative group">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="Search people, places, guides or #tags..." 
                  className="h-14 pl-12 pr-32 bg-white border-none shadow-lg text-lg rounded-2xl focus-visible:ring-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <Button 
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-primary/90 rounded-xl px-6"
                  disabled={isSearching}
                >
                  {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
                </Button>
              </form>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-12 p-0 space-x-8 mb-6 overflow-x-auto">
                <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none px-2">All Results</TabsTrigger>
                <TabsTrigger value="people" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none px-2">People</TabsTrigger>
                <TabsTrigger value="places" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none px-2">Destinations</TabsTrigger>
                <TabsTrigger value="guides" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none px-2">Guides</TabsTrigger>
                <TabsTrigger value="tags" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none px-2">Topics</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                {searchQuery && (
                  <div className="text-sm text-muted-foreground">
                    Showing results for <span className="font-bold text-foreground">"{searchQuery}"</span>
                  </div>
                )}

                {/* People Preview */}
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold flex items-center gap-2"><UserIcon className="h-4 w-4 text-primary" /> People</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredPeople.slice(0, 4).map(user => <UserSearchResult key={user.id} {...user} />)}
                  </div>
                </section>

                {/* Places Preview */}
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold flex items-center gap-2"><Compass className="h-4 w-4 text-primary" /> Destinations</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredPlaces.slice(0, 4).map(place => <PlaceSearchResult key={place.id} {...place} />)}
                  </div>
                </section>

                {/* Guides Preview */}
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold flex items-center gap-2"><UserCheck className="h-4 w-4 text-primary" /> Guides</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredGuides.slice(0, 4).map(guide => <GuideSearchResult key={guide.id} {...guide} />)}
                  </div>
                </section>
              </TabsContent>

              <TabsContent value="people" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPeople.length > 0 ? filteredPeople.map(user => <UserSearchResult key={user.id} {...user} />) : <NoResults />}
                </div>
              </TabsContent>

              <TabsContent value="places" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPlaces.length > 0 ? filteredPlaces.map(place => <PlaceSearchResult key={place.id} {...place} />) : <NoResults />}
                </div>
              </TabsContent>

              <TabsContent value="guides" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredGuides.length > 0 ? filteredGuides.map(guide => <GuideSearchResult key={guide.id} {...guide} />) : <NoResults />}
                </div>
              </TabsContent>

              <TabsContent value="tags" className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {filteredTags.length > 0 ? filteredTags.map(tag => (
                    <Badge key={tag} className="bg-white text-primary border-primary/20 hover:bg-primary/5 cursor-pointer p-3 text-sm">
                      <Hash className="h-4 w-4 mr-1" /> {tag}
                    </Badge>
                  )) : <NoResults />}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}

function UserSearchResult({ id, name, handle, avatar, bio }: any) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer border-none shadow-sm">
      <CardContent className="p-4 flex items-center space-x-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 overflow-hidden">
          <h4 className="font-bold text-sm truncate">{name}</h4>
          <p className="text-xs text-muted-foreground">@{handle}</p>
          <p className="text-[11px] text-muted-foreground truncate mt-1">{bio}</p>
        </div>
        <Button size="sm" variant="outline" asChild>
          <Link href={`/profile/${id}`}>View</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function PlaceSearchResult({ name, location, rating, image }: any) {
  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group cursor-pointer">
      <div className="flex items-center">
        <div className="relative h-24 w-24 shrink-0">
          <Image src={image} alt={name} fill className="object-cover" />
        </div>
        <CardContent className="p-4 flex-1">
          <h4 className="font-bold text-sm">{name}</h4>
          <div className="flex items-center text-xs text-muted-foreground mt-1">
            <MapPin className="h-3 w-3 mr-1 text-primary" />
            {location}
          </div>
          <div className="flex items-center mt-2">
            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
            <span className="text-[11px] font-bold">{rating}</span>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}

function GuideSearchResult({ id, name, location, specialty, rating, avatar }: any) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-4 flex items-center space-x-4">
        <Avatar className="h-12 w-12 border">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm">{name}</h4>
            <Badge variant="outline" className="text-[9px] text-primary border-primary/20">{specialty}</Badge>
          </div>
          <p className="text-[11px] text-muted-foreground flex items-center mt-1">
            <MapPin className="h-2.5 w-2.5 mr-1 text-primary" /> {location}
          </p>
          <div className="flex items-center mt-1 text-yellow-500 text-[10px] font-bold">
            <Star className="h-3 w-3 mr-1 fill-current" /> {rating}
          </div>
        </div>
        <Button size="sm" variant="outline" asChild>
          <Link href="/tours">Book</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function NoResults() {
  return (
    <div className="col-span-full py-20 text-center space-y-4">
      <div className="bg-muted/50 p-6 rounded-full w-fit mx-auto">
        <SearchIcon className="h-12 w-12 text-muted-foreground opacity-20" />
      </div>
      <p className="text-muted-foreground font-medium">No matches found. Try different keywords.</p>
    </div>
  )
}
