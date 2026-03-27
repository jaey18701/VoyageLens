"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { TrendingSidebar } from "@/components/social/TrendingSidebar"
import { PostCard } from "@/components/social/PostCard"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Flame, Award, Globe, MapPin, Star, Users, Hash } from "lucide-react"
import Image from "next/image"

export default function TrendingPage() {
  const trendingTopics = [
    { tag: "SummerInItaly", count: "12.5k", growth: "+25%" },
    { tag: "KyotoCherryBlossom", count: "8.2k", growth: "+40%" },
    { tag: "BackpackingEurope", count: "15.1k", growth: "+5%" },
    { tag: "HiddenGems", count: "22.4k", growth: "+18%" },
    { tag: "SoloTravelTips", count: "9.7k", growth: "+12%" },
  ]

  const trendingPosts = [
    {
      id: "t1",
      user: { name: "Julian Explorer", handle: "julian_exp", avatar: "https://picsum.photos/seed/user10/100/100" },
      location: "Positano, Italy",
      caption: "Living the Italian dream on the Amalfi Coast. The colors here are just unreal! 🇮🇹🍋",
      imageUrl: "https://picsum.photos/seed/positano/800/1000",
      likes: 1243,
      comments: 84,
      rating: 4.9,
      tags: ["italy", "amalficoast", "summer", "travel"]
    },
    {
      id: "t2",
      user: { name: "Elena Woods", handle: "elenawild", avatar: "https://picsum.photos/seed/user11/100/100" },
      location: "Yosemite National Park, USA",
      caption: "Finally made it to the top of El Capitan. The view is worth every drop of sweat. Nature is the ultimate architect. 🏔️🌲",
      imageUrl: "https://picsum.photos/seed/yosemite/800/1000",
      likes: 892,
      comments: 56,
      rating: 5.0,
      tags: ["yosemite", "hiking", "adventure", "usa"]
    }
  ]

  const risingDestinations = [
    { name: "Santorini", country: "Greece", posts: "24.2k", growth: "+12%", image: "https://picsum.photos/seed/santorini/400/300" },
    { name: "Kyoto", country: "Japan", posts: "18.5k", growth: "+40%", image: "https://picsum.photos/seed/kyoto/400/300" },
    { name: "Banff", country: "Canada", posts: "9.8k", growth: "+15%", image: "https://picsum.photos/seed/banff/400/300" },
    { name: "Cappadocia", country: "Turkey", posts: "12.1k", growth: "+22%", image: "https://picsum.photos/seed/turkey/400/300" },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex gap-8 relative">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 py-6 lg:ml-64 xl:mr-80 max-w-2xl mx-auto w-full">
            <div className="space-y-8">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-headline font-bold">What's Trending</h1>
                  <p className="text-sm text-muted-foreground">Based on current post activity and topic counts worldwide.</p>
                </div>
              </div>

              <section className="space-y-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Hash className="h-5 w-5 text-primary" />
                  Trending Topics
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trendingTopics.map((topic) => (
                    <Card key={topic.tag} className="border-none shadow-sm hover:bg-primary/5 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-bold text-sm">#{topic.tag}</p>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{topic.count} posts</p>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 border-none font-bold">
                          {topic.growth}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <Tabs defaultValue="posts" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8 bg-muted/50 p-1 rounded-xl">
                  <TabsTrigger value="posts" className="rounded-lg space-x-2">
                    <Flame className="h-4 w-4" />
                    <span>Viral Posts</span>
                  </TabsTrigger>
                  <TabsTrigger value="destinations" className="rounded-lg space-x-2">
                    <Globe className="h-4 w-4" />
                    <span>Popular Spots</span>
                  </TabsTrigger>
                  <TabsTrigger value="guides" className="rounded-lg space-x-2">
                    <Award className="h-4 w-4" />
                    <span>Top Guides</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="posts" className="space-y-6">
                  {trendingPosts.map(post => (
                    <PostCard key={post.id} {...post} />
                  ))}
                  <div className="py-8 text-center">
                    <Button variant="outline" className="text-primary font-bold">Load More Viral Content</Button>
                  </div>
                </TabsContent>

                <TabsContent value="destinations" className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {risingDestinations.map((dest) => (
                      <Card key={dest.name} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group cursor-pointer">
                        <div className="relative h-40">
                          <Image 
                            src={dest.image} 
                            alt={dest.name} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 300px"
                          />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-white/90 text-primary border-none shadow-sm">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              {dest.growth}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-bold text-lg">{dest.name}</h3>
                          <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <MapPin className="h-3 w-3 mr-1 text-primary" />
                            {dest.country}
                          </div>
                          <div className="flex items-center justify-between mt-4">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{dest.posts} posts recorded</span>
                            <Button variant="ghost" size="sm" className="h-7 text-xs text-primary font-bold">Explore</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="guides" className="space-y-6">
                  <Card className="bg-primary/5 border-primary/10">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center">
                        <Award className="h-5 w-5 mr-2 text-primary" />
                        Guide of the Month
                      </CardTitle>
                      <CardDescription>Based on booking counts and verified reviews.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center space-x-4">
                      <div className="relative h-20 w-20 rounded-full overflow-hidden border-2 border-white shadow-md">
                        <Image src="https://picsum.photos/seed/guide_top/200/200" alt="Top Guide" fill className="object-cover" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h4 className="font-bold">Yuki Tanaka</h4>
                        <p className="text-xs text-muted-foreground">Kyoto, Japan • Temple Photography</p>
                        <div className="flex items-center text-xs font-bold text-yellow-600">
                          <Star className="h-3 w-3 mr-1 fill-current" />
                          5.0 (89 reviews)
                        </div>
                      </div>
                      <Button className="bg-primary hover:bg-primary/90">View Profile</Button>
                    </CardContent>
                  </Card>

                  <div className="text-center py-12">
                    <Users className="h-12 w-12 text-muted mx-auto mb-4" />
                    <h3 className="font-bold text-lg">Top Guide Rankings</h3>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto">Rankings are updated weekly based on booking frequency and traveler satisfaction scores.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          <TrendingSidebar />
        </div>
      </main>

      <div className="h-20 md:hidden" />
    </div>
  )
}
