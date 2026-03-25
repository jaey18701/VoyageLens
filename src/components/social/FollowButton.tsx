"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useUser, useFirebase } from "@/firebase"
import { followUser, unfollowUser } from "@/firebase/social-actions"
import { UserPlus, UserMinus, Loader2 } from "lucide-react"

interface FollowButtonProps {
  targetUserId: string
  isFollowing: boolean
  className?: string
}

export function FollowButton({ targetUserId, isFollowing, className }: FollowButtonProps) {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const [isLoading, setIsLoading] = React.useState(false)

  if (!user || user.uid === targetUserId) return null

  const handleToggleFollow = async () => {
    setIsLoading(true)
    try {
      if (isFollowing) {
        unfollowUser(firestore, user.uid, targetUserId)
      } else {
        followUser(firestore, user.uid, targetUserId)
      }
    } finally {
      // Small delay to allow Firestore cache to update UI if needed
      setTimeout(() => setIsLoading(false), 500)
    }
  }

  return (
    <Button 
      variant={isFollowing ? "outline" : "default"}
      size="sm"
      className={className}
      onClick={handleToggleFollow}
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
      ) : isFollowing ? (
        <UserMinus className="h-4 w-4 mr-2" />
      ) : (
        <UserPlus className="h-4 w-4 mr-2" />
      )}
      {isFollowing ? "Unfollow" : "Follow"}
    </Button>
  )
}
