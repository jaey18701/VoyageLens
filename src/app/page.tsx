"use client"

import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { CreatePost } from "@/components/social/CreatePost"
import { PostCard } from "@/components/social/PostCard"
import { TrendingSidebar } from "@/components/social/TrendingSidebar"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function Home() {
  const posts = [
    {
      id: "1",
      user: { name: "Julian Explorer", handle: "julian_exp", avatar: "https://picsum.photos/seed/user10/100/100" },
      location: "Positano, Italy",
      caption: "Living the Italian dream on the Amalfi Coast. The colors here are just unreal! 🇮🇹🍋",
      imageUrl: "https://picsum.photos/seed/positano/800/1000",
      likes: 1243,
      comments: 84,
      rating: 4.9,
      tags: ["italy", "amalficoast", "summer", "travel"]
    },
    {
      id: "2",
      user: { name: "Elena Woods", handle: "elenawild", avatar: "https://picsum.photos/seed/user11/100/100" },
      location: "Yosemite National Park, USA",
      caption: "Finally made it to the top of El Capitan. The view is worth every drop of sweat. Nature is the ultimate architect. 🏔️🌲",
      imageUrl: "https://picsum.photos/seed/yosemite/800/1000",
      likes: 892,
      comments: 56,
      rating: 5.0,
      tags: ["yosemite", "hiking", "adventure", "usa"]
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex gap-8 relative">
          {/* Left Sidebar */}
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          {/* Main Feed */}
          <div className="flex-1 py-6 lg:ml-64 xl:mr-80 max-w-2xl mx-auto w-full">
            <div className="flex flex-col space-y-6">
              <div className="lg:hidden mb-4">
                <h1 className="text-2xl font-headline font-bold text-primary">Your Feed</h1>
              </div>
              
              <CreatePost />

              <div className="space-y-6">
                {posts.map(post => (
                  <PostCard key={post.id} {...post} />
                ))}
              </div>

              {/* End of Feed Loading State (Mock) */}
              <div className="py-12 flex justify-center">
                <p className="text-muted-foreground text-sm font-medium italic">You're all caught up! ✨</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <TrendingSidebar />
        </div>
      </main>

      {/* Mobile Navigation Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t h-16 flex items-center justify-around z-50 px-4">
        <button className="text-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></button>
        <button className="text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>
        <button className="bg-primary text-white p-2 rounded-full -mt-8 shadow-lg"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg></button>
        <button className="text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg></button>
        <button className="text-muted-foreground"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></button>
      </div>
    </div>
  )
}
