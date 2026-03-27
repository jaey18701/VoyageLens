
"use client"

import Link from "next/link"
import { Home, Compass, MessageSquare, Heart, Settings, LogOut, TrendingUp, Radar, UserCheck, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SidebarNav() {
  const menuItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: TrendingUp, label: "Trending", href: "/trending" },
    { icon: Radar, label: "Find Me", href: "/nearby" },
    { icon: UserCheck, label: "Book Guide", href: "/tours" },
    { icon: MessageSquare, label: "Messages", href: "/messages" },
    { icon: Heart, label: "Notifications", href: "/notifications" },
    { icon: HelpCircle, label: "Help Center", href: "/help" },
    { icon: Settings, label: "Settings", href: "/profile" },
  ]

  return (
    <div className="hidden lg:flex flex-col h-[calc(100vh-4rem)] py-6 w-64 fixed overflow-y-auto">
      <div className="space-y-1">
        {menuItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="w-full justify-start space-x-4 px-4 h-12 hover:bg-white hover:text-primary transition-all duration-200 group"
            asChild
          >
            <Link href={item.href}>
              <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          </Button>
        ))}
      </div>

      <div className="mt-auto space-y-4 pt-4 border-t border-muted/50">
        <div className="bg-primary/5 p-4 rounded-xl space-y-2">
          <h4 className="text-sm font-headline font-semibold text-primary">Upgrade to Pro</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">Unlock advanced map features and longer vlogs.</p>
          <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-xs">Learn More</Button>
        </div>
        
        <Button variant="ghost" className="w-full justify-start space-x-4 px-4 h-12 text-destructive hover:bg-destructive/5 hover:text-destructive">
          <LogOut className="h-5 w-5" />
          <span className="text-sm font-medium">Log Out</span>
        </Button>
      </div>
    </div>
  )
}
