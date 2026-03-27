
"use client"

import Link from "next/link"
import { Home, Compass, MessageSquare, Heart, Settings, LogOut, TrendingUp, Radar, UserCheck, HelpCircle, HeartPulse, Sparkles, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"

export function SidebarNav() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  
  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  const navItems = [
    { icon: Home, label: "Home Feed", href: "/" },
    { icon: Search, label: "Search", href: "/search" },
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: TrendingUp, label: "Trending", href: "/trending" },
    { icon: Radar, label: "Find Me", href: "/nearby" },
    { icon: UserCheck, label: "Book Guide", href: "/tours" },
    { icon: HeartPulse, label: "Travel Insurance", href: "/insurance" },
    { icon: MessageSquare, label: "Messages", href: "/messages" },
    { icon: Heart, label: "Notifications", href: "/notifications" },
    { icon: HelpCircle, label: "Help Center", href: "/help" },
    { icon: Settings, label: "Settings", href: "/profile" },
  ]

  return (
    <div className="hidden lg:flex flex-col h-[calc(100vh-4rem)] py-6 w-64 fixed overflow-y-auto bg-background/50 backdrop-blur-sm border-r">
      <div className="space-y-1 px-4">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="w-full justify-start space-x-4 px-4 h-11 hover:bg-white hover:text-primary transition-all duration-200 group"
            asChild
          >
            <Link href={item.href}>
              <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          </Button>
        ))}
      </div>

      <div className="mt-auto space-y-4 pt-4 px-4 border-t border-muted/50">
        {!profile?.isPremium && (
          <div className="bg-amber-50 p-4 rounded-xl space-y-2 border border-amber-100 shadow-sm">
            <h4 className="text-sm font-headline font-semibold text-amber-600 flex items-center">
              <Sparkles className="h-4 w-4 mr-2" />
              Upgrade to Premium
            </h4>
            <p className="text-[10px] text-muted-foreground leading-relaxed">Unlock the AI Translator, Insurance Marketplace, and advanced maps.</p>
            <Button size="sm" className="w-full bg-amber-500 hover:bg-amber-600 text-[10px] h-8 font-bold" asChild>
              <Link href="/premium">Learn More</Link>
            </Button>
          </div>
        )}
        
        <Button variant="ghost" className="w-full justify-start space-x-4 px-4 h-11 text-destructive hover:bg-destructive/5 hover:text-destructive">
          <LogOut className="h-5 w-5" />
          <span className="text-sm font-medium">Log Out</span>
        </Button>
      </div>
    </div>
  )
}
