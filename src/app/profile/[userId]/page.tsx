"use client"

import * as React from "react"
import { useParams } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { PostCard } from "@/components/social/PostCard"
import { TrendingSidebar } from "@/components/social/TrendingSidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useUser, useDoc, useMemoFirebase, useCollection } from "@/firebase"
import { doc, collection, query, where } from "firebase/firestore"
import { Calendar, MapPin, MessageCircle, MoreHorizontal } from "lucide-react"
import { format } from "date-fns"
import { FollowButton } from "@/components/social/FollowButton"

export default function UserProfilePage() {
  const params = useParams()
  const userId = params.userId as string
  const { user: currentUser } = useUser()

  const profileRef = useMemoFirebase(() => doc(useFirebase().firestore, "userProfiles", userId), [userId])
  const { data: profile } = useDoc(profileRef)

  // Mock posts for the user
  const userPosts = [
    {
      id: "p1",
      user: { name: profile?.username || "Loading...", handle: profile?.username?.toLowerCase() || "user", avatar: profile?.profilePictureUrl || "https://picsum.photos/seed/user/100/100" },
      location: "Kyoto, Japan",
      caption: "Temple hopping in Kyoto. The serenity here is unmatched. ⛩️✨",
      imageUrl: "https://picsum.photos/seed/kyoto/800/1000",
      likes: 452,
      comments: 23,
      rating: 4.8,
      tags: ["japan", "kyoto", "culture"]
    }
  ]

  const isFollowing = currentUser ? (profile?.followerUserIds?.includes(currentUser.uid) || false) : false

  if (!profile) return <div className="p-8 text-center">Loading profile...</div>

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex gap-8 relative">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 py-6 lg:ml-64 xl:mr-80 max-w-2xl mx-auto w-full">
            <div className="space-y-8">
              {/* Profile Header */}
              <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <Avatar className="h-24 w-24 border-4 border-white shadow-md -mt-12">
                    <AvatarImage src={profile.profilePictureUrl || `https://picsum.photos/seed/${userId}/200/200`} />
                    <AvatarFallback>{profile.username[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-5 w-5" /></Button>
                    <Button variant="outline" size="icon"><MessageCircle className="h-5 w-5" /></Button>
                    <FollowButton targetUserId={userId} isFollowing={isFollowing} className="px-6" />
                  </div>
                </div>

                <div>
                  <h1 className="text-2xl font-bold">{profile.username}</h1>
                  <p className="text-sm text-muted-foreground">@{profile.username.toLowerCase()}</p>
                </div>

                <p className="text-sm leading-relaxed">{profile.bio || "No bio yet."}</p>

                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center"><MapPin className="h-3 w-3 mr-1 text-primary" /> {profile.accountCreationLocation}</div>
                  <div className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> Joined {profile.dateJoined ? format(new Date(profile.dateJoined), 'MMM yyyy') : 'Loading...'}</div>
                </div>

                <div className="flex space-x-6 pt-2">
                  <div className="text-sm">
                    <span className="font-bold">{profile.followerUserIds?.length || 0}</span> <span className="text-muted-foreground">Followers</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-bold">{profile.followedUserIds?.length || 0}</span> <span className="text-muted-foreground">Following</span>
                  </div>
                </div>
              </div>

              {/* User Feed */}
              <div className="space-y-6">
                <h2 className="text-xl font-headline font-bold">Posts</h2>
                {userPosts.map(post => (
                  <PostCard key={post.id} {...post} />
                ))}
              </div>
            </div>
          </div>

          <TrendingSidebar />
        </div>
      </main>
    </div>
  )
}
