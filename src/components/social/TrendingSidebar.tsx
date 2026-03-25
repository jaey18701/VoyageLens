"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, UserPlus } from "lucide-react"
import { LocationAssistant } from "./LocationAssistant"

export function TrendingSidebar() {
  const trendingLocations = [
    { name: "Santorini, Greece", posts: "2.4k" },
    { name: "Kyoto, Japan", posts: "1.8k" },
    { name: "Banff, Canada", posts: "900" },
  ]

  const suggestUsers = [
    { name: "Alex Travel", handle: "alextraveller", avatar: "https://picsum.photos/seed/user3/100/100" },
    { name: "Sarah Wander", handle: "sarahw", avatar: "https://picsum.photos/seed/user4/100/100" },
  ]

  return (
    <div className="hidden xl:flex flex-col space-y-6 w-80 fixed right-4 top-20 overflow-y-auto max-h-[calc(100vh-6rem)] pb-8 pr-2">
      <LocationAssistant />

      <Card className="border-none shadow-sm bg-white">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-sm font-headline flex items-center">
            <TrendingUp className="h-4 w-4 mr-2 text-primary" />
            Trending Locations
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-4">
          {trendingLocations.map((loc) => (
            <div key={loc.name} className="flex justify-between items-center group cursor-pointer">
              <div className="flex flex-col">
                <span className="text-sm font-medium group-hover:text-primary transition-colors">{loc.name}</span>
                <span className="text-xs text-muted-foreground">{loc.posts} posts this week</span>
              </div>
              <Badge variant="outline" className="text-[10px]">Hot</Badge>
            </div>
          ))}
          <Button variant="link" className="text-xs p-0 h-auto text-primary font-medium">Show more</Button>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-sm font-headline">Who to Follow</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-4">
          {suggestUsers.map((user) => (
            <div key={user.handle} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-9 w-9 border">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">{user.name}</span>
                  <span className="text-[10px] text-muted-foreground">@{user.handle}</span>
                </div>
              </div>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-primary hover:bg-primary/10">
                <UserPlus className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="px-4 text-[10px] text-muted-foreground">
        <nav className="flex flex-wrap gap-2 mb-2">
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Cookie Policy</a>
          <a href="#" className="hover:underline">Ads info</a>
        </nav>
        <p>© 2024 VoyageLens Inc.</p>
      </div>
    </div>
  )
}
