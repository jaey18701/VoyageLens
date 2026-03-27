
"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function PoliciesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto py-8">
        <div className="flex gap-8">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 lg:ml-64 max-w-4xl space-y-8">
            <h1 className="text-3xl font-headline font-bold">Privacy Policy & Terms</h1>
            
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>1. Data Collection</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>VoyageLens collects minimal personal data required for the service. This includes your username, optional profile information, and location data only when you opt-in to features like 'Verified Stamps' or 'Find Me'.</p>
                <p>We do not sell your data to third parties. Your location is never stored permanently unless you explicitly post content tagged with that location.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>2. Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <ul className="list-disc pl-5 space-y-2">
                  <li>Respect local cultures and traditions.</li>
                  <li>Do not post deceptive or misleading content.</li>
                  <li>Harassment or hate speech will result in immediate account suspension.</li>
                  <li>Ensure you have the right to share the media you upload.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>3. Tour Guide Liability</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>While VoyageLens verifies the identity of tour guides, we are not responsible for the direct conduct during tours. We recommend travelers always meet in public places first and follow our safety guidelines.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
