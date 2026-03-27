"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { HeartPulse, ShieldCheck, Umbrella, PlaneTakeoff, Loader2, PlusCircle, CheckCircle2 } from "lucide-react"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import Link from "next/link"
import { toast } from "@/hooks/use-toast"

export default function InsurancePage() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const [isApplying, setIsApplying] = React.useState<string | null>(null)

  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  const insurancePlans = [
    {
      id: "1",
      company: "GlobalGuard",
      planName: "Explorer Elite",
      coverage: "$1,000,000",
      price: "$45 / trip",
      features: ["Emergency Medical", "Trip Cancellation", "Gear Protection"],
      verified: true
    },
    {
      id: "2",
      company: "SafeVoyage",
      planName: "Backpacker Basic",
      coverage: "$250,000",
      price: "$19 / trip",
      features: ["Medical Evacuation", "Lost Luggage", "24/7 Hotline"],
      verified: true
    },
    {
      id: "3",
      company: "NomadShield",
      planName: "Digital Nomad Annual",
      coverage: "$500,000",
      price: "$99 / month",
      features: ["Global Coverage", "Laptop & Equipment", "Mental Health"],
      verified: true
    }
  ]

  const handleApply = (planId: string) => {
    setIsApplying(planId)
    setTimeout(() => {
      setIsApplying(null)
      toast({
        title: "Application Sent",
        description: "The insurance company will review your trip details and respond shortly.",
      })
    }, 1500)
  }

  if (profile && !profile.isPremium) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8">
          <Card className="max-w-md w-full text-center p-8 space-y-6">
            <div className="bg-red-100 h-16 w-16 rounded-full flex items-center justify-center mx-auto">
              <HeartPulse className="h-8 w-8 text-red-600" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Premium Feature</h2>
              <p className="text-muted-foreground">Travel insurance services are exclusively available for our Premium Explorers.</p>
            </div>
            <Button className="w-full bg-amber-500 hover:bg-amber-600" asChild>
              <Link href="/premium">Upgrade to Premium</Link>
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto py-8">
        <div className="flex gap-8">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 space-y-8 lg:ml-64">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-red-600">
                  <HeartPulse className="h-8 w-8" />
                  <h1 className="text-3xl font-headline font-bold">Travel Insurance Marketplace</h1>
                </div>
                <p className="text-muted-foreground">Compare and signup for international travel insurance from verified providers.</p>
              </div>
              <Button variant="outline" className="border-primary text-primary font-bold" asChild>
                <Link href="/insurance/register">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Register as Provider
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {insurancePlans.map((plan) => (
                <Card key={plan.id} className="border-none shadow-sm hover:shadow-md transition-all flex flex-col">
                  <CardHeader className="bg-muted/30 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="h-12 w-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <Umbrella className="h-6 w-6 text-primary" />
                      </div>
                      {plan.verified && (
                        <Badge variant="secondary" className="bg-green-50 text-green-600 border-green-200">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">{plan.company}</CardTitle>
                    <CardDescription>{plan.planName}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 flex-1 space-y-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold">{plan.price}</span>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Coverage Limit</p>
                      <p className="font-bold text-primary">{plan.coverage}</p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center text-xs text-muted-foreground">
                          <ShieldCheck className="h-3 w-3 mr-2 text-primary" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 mt-auto">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 font-bold"
                      onClick={() => handleApply(plan.id)}
                      disabled={isApplying === plan.id}
                    >
                      {isApplying === plan.id ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <PlaneTakeoff className="h-4 w-4 mr-2" />}
                      Apply for Coverage
                    </Button>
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