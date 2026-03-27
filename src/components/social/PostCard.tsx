"use client"

import * as React from "react"
import Image from "next/image"
import { Heart, MessageCircle, Share2, MapPin, MoreHorizontal, Star, Repeat2, CheckCircle2, Bookmark, Wallet, Navigation, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"
import { useUser, useFirebase } from "@/firebase"
import { doc, setDoc, deleteDoc } from "firebase/firestore"
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates"

interface PostCardProps {
  id: string
  user: {
    name: string
    handle: string
    avatar: string
  }
  location: string
  caption: string
  imageUrl: string
  likes: number
  comments: number
  rating: number
  tags: string[]
  isLiked?: boolean
  isBookmarked?: boolean
  costEstimate?: string
  directions?: string
  bestTimeToVisit?: string
}

export function PostCard({ 
  id, 
  user, 
  location, 
  caption, 
  imageUrl, 
  likes, 
  comments, 
  rating, 
  tags, 
  isLiked: initialLiked,
  isBookmarked: initialBookmarked,
  costEstimate,
  directions,
  bestTimeToVisit
}: PostCardProps) {
  const { user: currentUser } = useUser()
  const { firestore } = useFirebase()
  const [liked, setLiked] = React.useState(initialLiked)
  const [bookmarked, setBookmarked] = React.useState(initialBookmarked)
  const [likeCount, setLikeCount] = React.useState(likes)

  const toggleLike = () => {
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)
  }

  const toggleBookmark = () => {
    if (!currentUser) {
      toast({ title: "Auth required", description: "Please sign in to save trips." })
      return
    }

    const bookmarkRef = doc(firestore, "userProfiles", currentUser.uid, "bookmarks", id)
    
    if (bookmarked) {
      deleteDocumentNonBlocking(bookmarkRef)
      setBookmarked(false)
      toast({ title: "Removed", description: "Trip removed from your bookmarks." })
    } else {
      setDocumentNonBlocking(bookmarkRef, {
        postId: id,
        savedAt: new Date().toISOString(),
        // Store minimal data for preview
        location,
        imageUrl,
        user
      }, { merge: true })
      setBookmarked(true)
      toast({ title: "Saved!", description: "Trip added to your bookmarks." })
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `VoyageLens - Post by ${user.name}`,
          text: caption,
          url: window.location.href,
        })
      } catch (error) {
        console.error("Error sharing:", error)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast({
        title: "Link Copied",
        description: "Post link has been copied to your clipboard.",
      })
    }
  }

  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow bg-card">
      <CardHeader className="flex flex-row items-center justify-between p-4 space-y-0">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10 border">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm leading-tight hover:underline cursor-pointer">{user.name}</span>
            <div className="flex items-center text-xs text-muted-foreground mt-0.5">
              <MapPin className="h-3 w-3 mr-1 text-primary" />
              <span>{location}</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <CheckCircle2 className="h-3 w-3 ml-1.5 text-secondary fill-secondary/10" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Verified Location Stamp</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", bookmarked ? "text-primary" : "text-muted-foreground")}
            onClick={toggleBookmark}
          >
            <Bookmark className={cn("h-5 w-5", bookmarked && "fill-current")} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </CardHeader>
      
      <div className="relative aspect-[4/5] bg-muted group">
        <Image
          src={imageUrl}
          alt={caption}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 600px"
        />
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-primary hover:bg-white/100 backdrop-blur-sm border-none shadow-sm">
            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
            {rating.toFixed(1)}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-4">
        <div className="space-y-2">
          <p className="text-sm leading-relaxed">
            <span className="font-bold mr-2">@{user.handle}</span>
            {caption}
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-secondary/10 text-primary border-none text-[10px] hover:bg-secondary/20 cursor-pointer">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Travel Info Cards */}
        <div className="grid grid-cols-3 gap-2 py-2 border-y border-muted/30">
          <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/20 space-y-1">
            <Wallet className="h-3.5 w-3.5 text-green-600" />
            <span className="text-[10px] text-muted-foreground font-bold uppercase">Cost</span>
            <span className="text-[11px] font-semibold truncate w-full text-center">{costEstimate || "N/A"}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/20 space-y-1">
            <Navigation className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-[10px] text-muted-foreground font-bold uppercase">Go To</span>
            <span className="text-[11px] font-semibold truncate w-full text-center">{directions || "N/A"}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/20 space-y-1">
            <CalendarDays className="h-3.5 w-3.5 text-amber-600" />
            <span className="text-[10px] text-muted-foreground font-bold uppercase">Best Time</span>
            <span className="text-[11px] font-semibold truncate w-full text-center">{bestTimeToVisit || "N/A"}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-muted/30 mt-2">
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" onClick={toggleLike} className={cn("hover:bg-red-50 hover:text-red-500 transition-colors", liked && "text-red-500")}>
            <Heart className={cn("h-5 w-5 mr-1.5", liked && "fill-current")} />
            <span className="text-xs font-medium">{likeCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-blue-50 hover:text-primary transition-colors">
            <MessageCircle className="h-5 w-5 mr-1.5" />
            <span className="text-xs font-medium">{comments}</span>
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-green-50 hover:text-green-600 transition-colors">
            <Repeat2 className="h-5 w-5 mr-1.5" />
            <span className="text-xs font-medium">12</span>
          </Button>
        </div>
        <Button variant="ghost" size="sm" onClick={handleShare} className="hover:bg-accent hover:text-white transition-colors">
          <Share2 className="h-5 w-5" />
        </Button>
      </CardFooter>
    </Card>
  )
}
