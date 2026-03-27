"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShieldAlert, HelpCircle, Lightbulb, CheckCircle2, HeartPulse } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto py-8">
        <div className="flex gap-8">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 lg:ml-64 max-w-4xl">
            <div className="mb-8">
              <h1 className="text-3xl font-headline font-bold">Help & Resources</h1>
              <p className="text-muted-foreground">Everything you need to travel safely and happily.</p>
            </div>

            <Tabs defaultValue="faq" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="faq" className="flex items-center">
                  <HelpCircle className="h-4 w-4 mr-1 md:mr-2" /> <span className="hidden sm:inline">FAQ</span>
                </TabsTrigger>
                <TabsTrigger value="safety" className="flex items-center">
                  <ShieldAlert className="h-4 w-4 mr-1 md:mr-2" /> <span className="hidden sm:inline">Safety</span>
                </TabsTrigger>
                <TabsTrigger value="health" className="flex items-center">
                  <HeartPulse className="h-4 w-4 mr-1 md:mr-2" /> <span className="hidden sm:inline">Health</span>
                </TabsTrigger>
                <TabsTrigger value="tips" className="flex items-center">
                  <Lightbulb className="h-4 w-4 mr-1 md:mr-2" /> <span className="hidden sm:inline">Tips</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="faq">
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Is VoyageLens free to use?</AccordionTrigger>
                        <AccordionContent>
                          Yes, VoyageLens is free for all travelers. We may offer premium features in the future, but sharing and exploring will always be core to our mission.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                        <AccordionTrigger>How do verified location stamps work?</AccordionTrigger>
                        <AccordionContent>
                          When you post, we use your device's GPS to confirm you are actually at the location you tagged. This helps prevent fake posts and ensures authenticity.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-3">
                        <AccordionTrigger>How do I book a tour guide?</AccordionTrigger>
                        <AccordionContent>
                          Visit the "Book Guide" section, search for your destination, and browse verified local guides. You can message them directly to arrange a tour.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="health">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center text-primary">
                        <HeartPulse className="h-5 w-5 mr-2" />
                        Travel Health Tips
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <p className="text-sm">Check CDC recommendations for vaccinations at least 2 months before travel.</p>
                      </div>
                      <div className="flex space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <p className="text-sm">Carry a basic first-aid kit with bandages, antiseptic, and pain relievers.</p>
                      </div>
                      <div className="flex space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <p className="text-sm">Stay hydrated but stick to bottled water in regions with poor tap water quality.</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">Emergency Care</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">Always save the local emergency numbers (like 911 or 112) of your destination in your contacts.</p>
                      <p className="text-sm text-muted-foreground">Ensure your travel insurance covers medical evacuations if you're visiting remote areas.</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="safety">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center text-red-600">
                        <ShieldAlert className="h-5 w-5 mr-2" />
                        Safety First
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <p className="text-sm">Always share your itinerary with a trusted friend or family member before leaving.</p>
                      </div>
                      <div className="flex space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <p className="text-sm">Keep digital and physical copies of your passport and travel insurance.</p>
                      </div>
                      <div className="flex space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <p className="text-sm">Use the "Find Me" feature carefully; only share your location with people you trust.</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">Scam Prevention</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">Be wary of "too good to be true" deals or unsolicited help in crowded tourist areas.</p>
                      <p className="text-sm text-muted-foreground">Always book tour guides through our verified platform to ensure they have been background-checked.</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="tips">
                <div className="space-y-6">
                  <Card className="border-none shadow-sm bg-primary/5">
                    <CardHeader>
                      <CardTitle className="text-lg">Tips to Enjoy Any Location</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="font-bold text-primary">Go Early</h4>
                        <p className="text-xs text-muted-foreground">Arrive at popular attractions 30 minutes before opening to beat the crowds and get the best photos.</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-bold text-primary">Eat Locally</h4>
                        <p className="text-xs text-muted-foreground">Walk at least 3 blocks away from main tourist squares to find better food at half the price.</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-bold text-primary">Learn Phrases</h4>
                        <p className="text-xs text-muted-foreground">Knowing "Hello", "Thank you", and "Please" in the local language opens doors and builds respect.</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-bold text-primary">Pack Light</h4>
                        <p className="text-xs text-muted-foreground">You don't need half the things you think you do. A light backpack makes commuting much easier.</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
