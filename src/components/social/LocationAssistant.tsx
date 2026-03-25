"use client"

import * as React from "react"
import { Sparkles, MapPin, Send, Loader2, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { aiLocationRecommendation, type AiLocationOutput } from "@/ai/flows/ai-location-recommendation"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

export function LocationAssistant() {
  const [mood, setMood] = React.useState("")
  const [activity, setActivity] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [recommendations, setRecommendations] = React.useState<AiLocationOutput['recommendations'] | null>(null)

  const handleGetRecommendations = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!mood || !activity) return

    setIsLoading(true)
    try {
      const result = await aiLocationRecommendation({ mood, activityType: activity })
      setRecommendations(result.recommendations)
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
          AI Exploration Guide
        </CardTitle>
        <CardDescription className="text-xs">
          Tell me your mood and what you want to do.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-4">
        <form onSubmit={handleGetRecommendations} className="space-y-3">
          <Input 
            placeholder="How are you feeling? (e.g. Adventurous)" 
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="text-xs h-8"
          />
          <Input 
            placeholder="What activity? (e.g. Hidden gems)" 
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="text-xs h-8"
          />
          <Button 
            disabled={isLoading || !mood || !activity} 
            className="w-full h-8 text-xs bg-primary hover:bg-primary/90"
          >
            {isLoading ? <Loader2 className="h-3 w-3 animate-spin mr-2" /> : <Compass className="h-3 w-3 mr-2" />}
            Discover Locations
          </Button>
        </form>

        {recommendations && (
          <ScrollArea className="h-[250px] pr-4">
            <div className="space-y-4">
              {recommendations.map((rec, i) => (
                <div key={i} className="p-3 bg-white rounded-lg shadow-sm border border-primary/10">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-primary">{rec.name}</h4>
                      <div className="flex items-center text-[10px] text-muted-foreground">
                        <MapPin className="h-2 w-2 mr-1" />
                        {rec.city}, {rec.country}
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] mt-2 leading-relaxed text-muted-foreground italic">
                    "{rec.reason}"
                  </p>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
