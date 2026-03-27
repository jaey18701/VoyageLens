
"use client"

import Link from "next/link"
import { Compass, Home, PlusCircle, UserCheck, HelpCircle, Bell, MessageSquare, Sparkles, Search as SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { CreatePost } from "@/components/social/CreatePost"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

export function Navbar() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const router = useRouter()
  const avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-1');

  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  const handleSearchClick = () => {
    router.push("/search")
  }

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-headline font-bold text-primary tracking-tight">VoyageLens</span>
          </Link>

          {/* Search Trigger (Mobile Icon, Desktop Input Mock) */}
          <div className="hidden lg:flex items-center relative max-w-[200px] xl:max-w-[300px]">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search..." 
              className="h-9 pl-9 bg-muted/50 border-none cursor-pointer hover:bg-muted/80 transition-colors"
              onClick={handleSearchClick}
              readOnly
            />
          </div>
        </div>

        {/* Navigation Icons - Visible on tablet and desktop */}
        <div className="hidden md:flex items-center space-x-1 mx-4">
          <Button variant="ghost" size="sm" asChild className="space-x-2">
            <Link href="/"><Home className="h-4 w-4" /> <span>Home</span></Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="space-x-2">
            <Link href="/explore"><Compass className="h-4 w-4" /> <span>Explore</span></Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="space-x-2">
            <Link href="/tours"><UserCheck className="h-4 w-4" /> <span>Tours</span></Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="space-x-2">
            <Link href="/help"><HelpCircle className="h-4 w-4" /> <span>Help</span></Link>
          </Button>
        </div>

        <div className="flex items-center space-x-1 md:space-x-4">
          <Button variant="ghost" size="icon" onClick={handleSearchClick} className="flex lg:hidden">
            <SearchIcon className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" asChild className="flex">
            <Link href="/messages"><MessageSquare className="h-5 w-5" /></Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="flex">
            <Link href="/notifications"><Bell className="h-5 w-5" /></Link>
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="default" className="bg-primary hover:bg-primary/90 hidden sm:flex space-x-2">
                <PlusCircle className="h-5 w-5" />
                <span>Post</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl p-0 overflow-hidden border-none">
              <DialogHeader className="p-4 border-b bg-muted/30">
                <DialogTitle>Create Post</DialogTitle>
              </DialogHeader>
              <div className="p-4">
                <CreatePost />
              </div>
            </DialogContent>
          </Dialog>
          
          <Link href="/profile">
            <div className="relative">
              <Avatar className="h-9 w-9 border-2 border-primary/10 hover:border-primary/50 transition-colors ml-2">
                <AvatarImage src={profile?.profilePictureUrl || avatar?.imageUrl} alt="User" />
                <AvatarFallback>VL</AvatarFallback>
              </Avatar>
              {profile?.isPremium && (
                <div className="absolute -top-1 -right-1 bg-amber-400 rounded-full p-0.5 border border-white">
                  <Sparkles className="h-2 w-2 text-white" />
                </div>
              )}
            </div>
          </Link>
        </div>
      </div>
    </nav>
  )
}
