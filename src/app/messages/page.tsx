"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Search, MoreVertical, Phone, Video } from "lucide-react"

export default function MessagesPage() {
  const [activeChat, setActiveChat] = React.useState("1")
  const [message, setMessage] = React.useState("")

  const chats = [
    {
      id: "1",
      user: { name: "Sarah Wander", handle: "sarahw", avatar: "https://picsum.photos/seed/user4/100/100" },
      lastMessage: "The photos from Bali are amazing!",
      time: "2m ago",
      online: true
    },
    {
      id: "2",
      user: { name: "Alex Travel", handle: "alextraveller", avatar: "https://picsum.photos/seed/user3/100/100" },
      lastMessage: "Are you planning to visit Japan soon?",
      time: "1h ago",
      online: false
    }
  ]

  const activeChatData = chats.find(c => c.id === activeChat)

  const messages = [
    { id: "1", senderId: "me", text: "Hey Sarah! Have you been to the Oia sunset yet?", time: "10:00 AM" },
    { id: "2", senderId: "1", text: "Yes! It was crowded but totally worth it. The blue domes are iconic.", time: "10:05 AM" },
    { id: "3", senderId: "me", text: "I'm heading there tomorrow. Any tips?", time: "10:07 AM" },
    { id: "4", senderId: "1", text: "The photos from Bali are amazing!", time: "10:10 AM" },
  ]

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto flex">
        <div className="hidden lg:block mr-8">
          <SidebarNav />
        </div>

        <div className="flex-1 flex py-6 lg:ml-64 h-[calc(100vh-4rem)]">
          {/* Chat List */}
          <Card className="w-80 border-none shadow-sm rounded-r-none border-r hidden md:flex flex-col">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold mb-4">Messages</h2>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search chats..." className="pl-9 h-9 bg-muted/50 border-none" />
              </div>
            </div>
            <ScrollArea className="flex-1">
              {chats.map((chat) => (
                <div 
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`p-4 flex items-center space-x-3 cursor-pointer hover:bg-muted/50 transition-colors ${activeChat === chat.id ? 'bg-primary/5' : ''}`}
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={chat.user.avatar} />
                      <AvatarFallback>{chat.user.name[0]}</AvatarFallback>
                    </Avatar>
                    {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-sm truncate">{chat.user.name}</span>
                      <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </Card>

          {/* Chat Window */}
          <Card className="flex-1 border-none shadow-sm flex flex-col rounded-l-none">
            {activeChatData && (
              <>
                <div className="p-4 border-b flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={activeChatData.user.avatar} />
                      <AvatarFallback>{activeChatData.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-sm">{activeChatData.user.name}</h3>
                      <p className="text-[10px] text-muted-foreground">@{activeChatData.user.handle}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Phone className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Video className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
                  </div>
                </div>

                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${
                          msg.senderId === 'me' 
                            ? 'bg-primary text-primary-foreground rounded-tr-none' 
                            : 'bg-muted rounded-tl-none'
                        }`}>
                          {msg.text}
                          <p className={`text-[10px] mt-1 opacity-70 ${msg.senderId === 'me' ? 'text-right' : ''}`}>
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="p-4 border-t">
                  <form className="flex space-x-2" onSubmit={(e) => { e.preventDefault(); setMessage("") }}>
                    <Input 
                      placeholder="Type a message..." 
                      className="flex-1 h-10" 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    <Button type="submit" size="icon" disabled={!message} className="h-10 w-10">
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
