"use client"

import * as React from "react"
import { Sparkles, MapPin, Send, Loader2, Compass, Wallet, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { aiLocationRecommendation, type AiLocationOutput } from "@/ai/flows/ai-location-recommendation"
import { ScrollArea } from "@/components/ui/scroll-area"

export function LocationAssistant() {
  const [query, setQuery] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [result, setResult] = React.useState<AiLocationOutput | null>(null)

  const handleGetRecommendations = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query) return

    setIsLoading(true)
    try {
      const res = await aiLocationRecommendation({ query })
      setResult(res)
      setQuery("")
    } catch (error) {
      console.error("AI Assistant Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-none shadow-sm bg-gradient-to-br from-primary/5 to-secondary/5">
      <CardHeader className="p-4">
        <CardTitle className="text-sm font-headline flex items-center text-primary">
          <Sparkles className="h-4 w-4 mr-2" />
          Conversational Travel Guide
        </CardTitle>
        <CardDescription className="text-xs">
          Try: "I'm in Abuja, 2 days, budget ₦50k, what can I do?"
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-4">
        <form onSubmit={handleGetRecommendations} className="flex gap-2">
          <Input 
            placeholder="Ask anything..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-xs h-9 bg-white"
            disabled={isLoading}
          />
          <Button 
            disabled={isLoading || !query} 
            size="icon"
            className="h-9 w-9 shrink-0 bg-primary hover:bg-primary/90"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>

        {result && (
          <div className="space-y-4">
            <div className="bg-white/50 p-3 rounded-lg text-xs leading-relaxed italic border border-primary/10">
              {result.conversationalResponse}
            </div>
            
            <ScrollArea className="h-[250px] pr-4">
              <div className="space-y-3">
                {result.recommendations.map((rec, i) => (
                  <div key={i} className="p-3 bg-white rounded-lg shadow-sm border border-primary/10 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-primary">{rec.name}</h4>
                        <div className="flex items-center text-[10px] text-muted-foreground">
                          <MapPin className="h-2 w-2 mr-1" />
                          {rec.city}, {rec.country}
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] leading-relaxed text-muted-foreground">
                      {rec.reason}
                    </p>
                    <div className="flex gap-3 pt-1">
                      <div className="flex items-center text-[9px] font-medium text-green-600">
                        <Wallet className="h-2.5 w-2.5 mr-1" />
                        {rec.estimatedCost}
                      </div>
                      <div className="flex items-center text-[9px] font-medium text-blue-600">
                        <Clock className="h-2.5 w-2.5 mr-1" />
                        {rec.duration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
