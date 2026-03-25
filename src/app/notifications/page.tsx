"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { TrendingSidebar } from "@/components/social/TrendingSidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageSquare, UserPlus, Star, Bell } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export default function NotificationsPage() {
  const notifications = [
    {
      id: "1",
      type: "like",
      user: { name: "Sarah Wander", avatar: "https://picsum.photos/seed/user4/100/100" },
      content: "liked your post from Positano",
      time: new Date(Date.now() - 1000 * 60 * 30),
      icon: Heart,
      iconColor: "text-red-500 bg-red-50"
    },
    {
      id: "2",
      type: "follow",
      user: { name: "Alex Travel", avatar: "https://picsum.photos/seed/user3/100/100" },
      content: "started following you",
      time: new Date(Date.now() - 1000 * 60 * 60 * 2),
      icon: UserPlus,
      iconColor: "text-blue-500 bg-blue-50"
    },
    {
      id: "3",
      type: "comment",
      user: { name: "Elena Woods", avatar: "https://picsum.photos/seed/user11/100/100" },
      content: "commented: 'Wow, this looks absolutely breathtaking!'",
      time: new Date(Date.now() - 1000 * 60 * 60 * 5),
      icon: MessageSquare,
      iconColor: "text-green-500 bg-green-50"
    },
    {
      id: "4",
      type: "rating",
      user: { name: "Julian Explorer", avatar: "https://picsum.photos/seed/user10/100/100" },
      content: "rated your post 5 stars",
      time: new Date(Date.now() - 1000 * 60 * 60 * 24),
      icon: Star,
      iconColor: "text-yellow-500 bg-yellow-50"
    }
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
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Bell className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-headline font-bold">Notifications</h1>
              </div>

              <div className="space-y-2">
                {notifications.map((notif) => (
                  <Card key={notif.id} className="border-none shadow-sm hover:bg-muted/30 transition-colors cursor-pointer">
                    <CardContent className="p-4 flex items-center space-x-4">
                      <div className="relative">
                        <Avatar className="h-12 w-12 border">
                          <AvatarImage src={notif.user.avatar} />
                          <AvatarFallback>{notif.user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className={`absolute -bottom-1 -right-1 p-1 rounded-full ${notif.iconColor} border-2 border-white`}>
                          <notif.icon className="h-3 w-3" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-bold">{notif.user.name}</span>{" "}
                          <span className="text-muted-foreground">{notif.content}</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDistanceToNow(notif.time)} ago
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <TrendingSidebar />
        </div>
      </main>
    </div>
  )
}
