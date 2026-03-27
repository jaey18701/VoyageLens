"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, CheckCircle2, CreditCard, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function GuideRegistrationPage() {
  const [step, setStep] = React.useState(1)
  const [isLoading, setIsLoading] = React.useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleNext = () => setStep(prev => prev + 1)
  const handleBack = () => setStep(prev => prev - 1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate payment and registration
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Registration Successful",
        description: "Your tour guide profile is now pending verification.",
      })
      router.push("/tours")
    }, 2000)
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container max-w-3xl mx-auto py-12 px-4">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-headline font-bold">Join Our Global Network</h1>
            <p className="text-muted-foreground">Share your local expertise and earn while meeting explorers from around the world.</p>
          </div>

          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-xs ${step >= 1 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>1</div>
            <div className={`h-1 w-12 rounded ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-xs ${step >= 2 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>2</div>
            <div className={`h-1 w-12 rounded ${step >= 3 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-xs ${step >= 3 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>3</div>
          </div>

          <Card className="border-none shadow-xl">
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <>
                  <CardHeader>
                    <CardTitle>Professional Details</CardTitle>
                    <CardDescription>Tell us about your experience and specialty.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input placeholder="John Doe" required />
                      </div>
                      <div className="space-y-2">
                        <Label>Base Location</Label>
                        <Input placeholder="Rome, Italy" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Specialty</Label>
                      <Input placeholder="e.g. Historical Walking Tours, Food Crawls" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Languages Spoken (comma separated)</Label>
                      <Input placeholder="English, Italian, French" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Professional Bio</Label>
                      <Textarea placeholder="Describe your passion and what makes your tours unique..." className="min-h-[100px]" required />
                    </div>
                  </CardContent>
                  <CardFooter className="justify-end">
                    <Button type="button" onClick={handleNext}>Next: Verification</Button>
                  </CardFooter>
                </>
              )}

              {step === 2 && (
                <>
                  <CardHeader>
                    <CardTitle>Verification Process</CardTitle>
                    <CardDescription>We ensure all our guides are legitimate professionals.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-primary/5 p-6 rounded-xl border border-primary/20 space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-bold">Identity Check</p>
                          <p className="text-muted-foreground">You will need to upload a valid government ID after registration.</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-bold">Background Screening</p>
                          <p className="text-muted-foreground">We partner with global agencies to ensure traveler safety.</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <Label>Professional Certifications (Optional)</Label>
                      <Input type="file" className="cursor-pointer" />
                      <p className="text-[10px] text-muted-foreground">Uploading a valid tourism license increases your trust score.</p>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-between">
                    <Button type="button" variant="ghost" onClick={handleBack}>Back</Button>
                    <Button type="button" onClick={handleNext}>Next: Finalize</Button>
                  </CardFooter>
                </>
              )}

              {step === 3 && (
                <>
                  <CardHeader>
                    <CardTitle>Verification Fee</CardTitle>
                    <CardDescription>A one-time $49 fee covers your verification and lifetime listing.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex flex-col items-center justify-center py-8 space-y-4 bg-muted/30 rounded-xl">
                      <CreditCard className="h-12 w-12 text-primary opacity-50" />
                      <div className="text-center">
                        <p className="text-2xl font-bold">$49.00</p>
                        <p className="text-xs text-muted-foreground">Non-refundable verification fee</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Card Number</Label>
                        <Input placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="MM/YY" />
                        <Input placeholder="CVC" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-between">
                    <Button type="button" variant="ghost" onClick={handleBack}>Back</Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90 min-w-[150px]" disabled={isLoading}>
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Pay & Register"}
                    </Button>
                  </CardFooter>
                </>
              )}
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}