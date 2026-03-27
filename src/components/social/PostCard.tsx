"use client"

import * as React from "react"
import Image from "next/image"
import { Heart, MessageCircle, Share2, MapPin, MoreHorizontal, Star, Repeat2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"

interface PostCardProps {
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
}

export function PostCard({ user, location, caption, imageUrl, likes, comments, rating, tags, isLiked: initialLiked }: PostCardProps) {
  const [liked, setLiked] = React.useState(initialLiked)
  const [likeCount, setLikeCount] = React.useState(likes)

  const toggleLike = () => {
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)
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
      // Fallback: Copy to clipboard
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
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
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

      <CardContent className="p-4 space-y-3">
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
