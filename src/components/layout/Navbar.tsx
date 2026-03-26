"use client"

import Link from "next/link"
import { Compass, Home, PlusCircle, Search, User, Bell, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { CreatePost } from "@/components/social/CreatePost"

export function Navbar() {
  const avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-1');

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-headline font-bold text-primary tracking-tight">VoyageLens</span>
        </Link>

        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search attractions, cities..."
              className="w-full bg-muted/50 pl-9 focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="flex items-center space-x-1 md:space-x-4">
          <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
            <Link href="/"><Home className="h-5 w-5" /></Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
            <Link href="/explore"><Compass className="h-5 w-5" /></Link>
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
            <Avatar className="h-9 w-9 border-2 border-primary/10 hover:border-primary/50 transition-colors ml-2">
              <AvatarImage src={avatar?.imageUrl} alt="User" />
              <AvatarFallback>VL</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </nav>
  )
}
