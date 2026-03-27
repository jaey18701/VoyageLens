"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HeartPulse, CheckCircle2, CreditCard, Loader2, Building2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function InsuranceRegistrationPage() {
  const [isLoading, setIsLoading] = React.useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Provider Registered",
        description: "Your insurance company has been submitted for verification.",
      })
      router.push("/insurance")
    }, 2000)
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container max-w-3xl mx-auto py-12 px-4">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-headline font-bold">List Your Insurance Plans</h1>
            <p className="text-muted-foreground">Partner with VoyageLens to provide safety and security to our global community of explorers.</p>
          </div>

          <Card className="border-none shadow-xl">
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-6 w-6 text-primary" />
                  Company Registration
                </CardTitle>
                <CardDescription>Enter your company details for our verification team.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input placeholder="e.g. GlobalGuard Insurance" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Headquarters Country</Label>
                    <Input placeholder="USA, Germany, etc." required />
                  </div>
                  <div className="space-y-2">
                    <Label>Official Website</Label>
                    <Input type="url" placeholder="https://..." required />
                  </div>
                  <div className="space-y-2">
                    <Label>Registration Number</Label>
                    <Input placeholder="Tax ID / Business ID" required />
                  </div>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100 space-y-4">
                  <h3 className="font-bold text-red-700 flex items-center gap-2">
                    <HeartPulse className="h-4 w-4" />
                    Listing Requirements
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-red-600">
                      <CheckCircle2 className="h-4 w-4 mr-2" /> Valid global insurance license
                    </div>
                    <div className="flex items-center text-sm text-red-600">
                      <CheckCircle2 className="h-4 w-4 mr-2" /> 24/7 multilingual emergency support
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Listing & Verification Fee</Label>
                  <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-bold">Annual Provider Fee</p>
                        <p className="text-xs text-muted-foreground">Billed annually for listing services</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-primary">$499.00</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-8 bg-muted/30 border-t justify-end">
                <Button type="submit" className="bg-primary hover:bg-primary/90 font-bold min-w-[200px]" disabled={isLoading}>
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Pay & Submit"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}