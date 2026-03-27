"use client"

import * as React from "react"
import { ImageIcon, MapPin, Sparkles, X, Loader2, Wallet, Navigation, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { aiCaptionDrafting } from "@/ai/flows/ai-caption-drafting-flow"
import { aiTagSuggestions } from "@/ai/flows/ai-tag-suggestions"
import { useToast } from "@/hooks/use-toast"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc, collection } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { Label } from "@/components/ui/label"

export function CreatePost() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const [caption, setCaption] = React.useState("")
  const [location, setLocation] = React.useState("")
  const [costEstimate, setCostEstimate] = React.useState("")
  const [directions, setDirections] = React.useState("")
  const [bestTimeToVisit, setBestTimeToVisit] = React.useState("")
  const [tags, setTags] = React.useState<string[]>([])
  const [isAiLoading, setIsAiLoading] = React.useState(false)
  const [isPosting, setIsPosting] = React.useState(false)
  const [photoPreview, setPhotoPreview] = React.useState<string | null>(null)
  const { toast } = useToast()

  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  // Suggest currency based on location
  React.useEffect(() => {
    if (profile?.accountCreationLocation && !costEstimate) {
      const loc = profile.accountCreationLocation.toLowerCase();
      if (loc.includes('nigeria')) setCostEstimate('₦');
      else if (loc.includes('south africa')) setCostEstimate('R');
      else if (loc.includes('usa')) setCostEstimate('$');
      else if (loc.includes('europe')) setCostEstimate('€');
      else if (loc.includes('uk') || loc.includes('britain')) setCostEstimate('£');
    }
  }, [profile?.accountCreationLocation]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSuggestAi = async () => {
    if (!location) {
      toast({ title: "Location required", description: "Please enter a location first." })
      return
    }

    setIsAiLoading(true)
    try {
      const photoUri = photoPreview || "https://picsum.photos/seed/placeholder/800/1000"
      const captionRes = await aiCaptionDrafting({
        location,
        photoDataUri: photoUri
      })
      
      const tagsRes = await aiTagSuggestions({
        location,
        caption: captionRes.caption,
        photoDataUri: photoUri
      })

      setCaption(captionRes.caption)
      setTags(tagsRes.suggestedTags)
      toast({ title: "AI Assistant", description: "Suggestions generated!" })
    } catch (error) {
      console.error("AI Assistant Error:", error)
      toast({ variant: "destructive", title: "AI error", description: "Failed to generate AI suggestions." })
    } finally {
      setIsAiLoading(false)
    }
  }

  const handlePost = async () => {
    if (!user || !profile) {
      toast({ variant: "destructive", title: "Auth required", description: "Please sign in to post." })
      return
    }

    setIsPosting(true)
    const postsRef = collection(firestore, "userProfiles", user.uid, "posts")
    
    const postData = {
      authorId: user.uid,
      location,
      caption,
      costEstimate,
      directions,
      bestTimeToVisit,
      imageUrl: photoPreview || `https://picsum.photos/seed/${Date.now()}/800/1000`,
      likes: 0,
      comments: 0,
      rating: 5.0,
      tags,
      createdAt: new Date().toISOString(),
      authorIsPrivate: profile.isPrivate || false,
      authorFollowerIds: profile.followerUserIds || []
    }

    addDocumentNonBlocking(postsRef, postData)
    
    toast({ title: "Success", description: "Your adventure has been posted!" })
    setCaption("")
    setLocation("")
    setCostEstimate("")
    setDirections("")
    setBestTimeToVisit("")
    setTags([])
    setPhotoPreview(null)
    setIsPosting(false)
  }

  return (
    <Card className="border-none shadow-sm mb-6 bg-white text-foreground">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center space-x-3">
          <div className="relative flex-1">
            <MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Where are you? (e.g., Paris, Bali...)"
              className="pl-9 h-10 bg-muted/30 border-none"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>

        <div className="relative">
          <Textarea
            placeholder="Write a caption for your adventure..."
            className="min-h-[100px] bg-muted/30 border-none resize-none focus-visible:ring-primary p-4"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
          <Button 
            size="sm" 
            variant="secondary" 
            className="absolute bottom-2 right-2 space-x-2 text-xs h-8 shadow-sm"
            onClick={handleSuggestAi}
            disabled={isAiLoading || isPosting}
          >
            {isAiLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
            <span>AI Assist</span>
          </Button>
        </div>

        {/* Travel Details Form */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Cost Estimate</Label>
            <div className="relative">
              <Wallet className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input 
                placeholder="e.g. 50,000" 
                className="pl-8 h-9 text-xs bg-muted/30 border-none"
                value={costEstimate}
                onChange={(e) => setCostEstimate(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Directions</Label>
            <div className="relative">
              <Navigation className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input 
                placeholder="e.g. 30min Drive" 
                className="pl-8 h-9 text-xs bg-muted/30 border-none"
                value={directions}
                onChange={(e) => setDirections(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Best Time</Label>
            <div className="relative">
              <CalendarDays className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input 
                placeholder="e.g. Nov - Feb" 
                className="pl-8 h-9 text-xs bg-muted/30 border-none"
                value={bestTimeToVisit}
                onChange={(e) => setBestTimeToVisit(e.target.value)}
              />
            </div>
          </div>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-primary/5 text-primary border-none">
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        {photoPreview && (
          <div className="relative aspect-video rounded-lg overflow-hidden group">
            <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
            <button 
              onClick={() => setPhotoPreview(null)}
              className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-muted/30">
          <div className="flex space-x-2">
            <label className="cursor-pointer">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <div className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors">
                <ImageIcon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Photo/Video</span>
              </div>
            </label>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 min-w-[100px]" 
            disabled={!caption || !location || isPosting}
            onClick={handlePost}
          >
            {isPosting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Post Adventure
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
