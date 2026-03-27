"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Check, HeartPulse, Languages, ShieldCheck, Zap } from "lucide-react"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { toast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function PremiumPage() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const router = useRouter()
  
  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  const handleUpgrade = () => {
    if (!profileRef || !user) return
    
    setDocumentNonBlocking(profileRef, { 
      id: user.uid,
      isPremium: true 
    }, { merge: true })
    
    toast({ title: "Welcome to Premium!", description: "You now have access to exclusive explorer tools." })
    router.push("/profile")
  }

  const features = [
    { icon: Languages, title: "AI Voice Translator", desc: "Real-time voice-to-text translation in 50+ languages." },
    { icon: HeartPulse, title: "Travel Insurance Marketplace", desc: "Direct access to curated global insurance plans." },
    { icon: ShieldCheck, title: "Priority Verification", desc: "Get your tour guide or content verified faster." },
    { icon: Zap, title: "Advanced Map Features", desc: "Exclusive layers for hidden gems and local secrets." },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container max-w-5xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-amber-100 text-amber-600 border-none font-bold px-3 py-1">PREMIUM EXPLORER</Badge>
              <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight">Elevate Your Travel Experience</h1>
              <p className="text-lg text-muted-foreground">Unlock the full power of VoyageLens with advanced AI tools and professional safety services.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-sm">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="border-none shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Sparkles className="h-24 w-24 text-primary" />
            </div>
            <CardHeader className="p-8 text-center border-b">
              <CardTitle className="text-2xl font-bold">Premium Plan</CardTitle>
              <CardDescription>Everything you need for worry-free travel.</CardDescription>
              <div className="mt-6 flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-muted-foreground">/ month</span>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              <div className="space-y-3">
                {["Unlimited AI Captions", "Verified Explorer Badge", "No Ads", "Concierge Support"].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="h-5 w-5 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="p-8 bg-muted/30">
              <Button 
                onClick={handleUpgrade} 
                className="w-full h-12 bg-primary hover:bg-primary/90 text-lg font-bold"
                disabled={profile?.isPremium}
              >
                {profile?.isPremium ? "Already Subscribed" : "Upgrade Now"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  )
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </div>
  )
}