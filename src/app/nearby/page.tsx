"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { SidebarNav } from "@/components/social/SidebarNav"
import { TrendingSidebar } from "@/components/social/TrendingSidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useUser, useDoc, useMemoFirebase, useCollection } from "@/firebase"
import { doc, collection, query, where, limit } from "firebase/firestore"
import { MapPin, Users, Radar, Loader2, Navigation, Wifi, WifiOff } from "lucide-react"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { useFirebase } from "@/firebase/provider"
import { toast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

export default function NearbyPage() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const [isLocating, setIsLocating] = React.useState(false)
  const [isOnline, setIsOnline] = React.useState(true)

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    setIsOnline(navigator.onLine)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const profileRef = useMemoFirebase(() => {
    if (!user) return null
    return doc(firestore, "userProfiles", user.uid)
  }, [user, firestore])

  const { data: profile } = useDoc(profileRef)

  const nearbyQuery = useMemoFirebase(() => {
    if (!profile?.isNearbyVisible) return null;
    
    return query(
      collection(firestore, "userProfiles"),
      where("isNearbyVisible", "==", true),
      where("isPrivate", "==", false),
      limit(20)
    )
  }, [firestore, profile?.isNearbyVisible])

  const { data: nearbyUsers, isLoading: isNearbyLoading } = useCollection(nearbyQuery)

  const handleToggleNearby = async (checked: boolean) => {
    if (!profileRef || !user) return

    const baseProfile = {
      id: user.uid,
      username: profile?.username || user.displayName || `Explorer_${user.uid.slice(0, 5)}`,
      dateJoined: profile?.dateJoined || new Date().toISOString(),
      accountCreationLocation: profile?.accountCreationLocation || "Unknown",
      darkModeEnabled: profile?.darkModeEnabled ?? false,
      isPrivate: profile?.isPrivate ?? false,
    }

    if (checked) {
      setIsLocating(true)
      if (!navigator.geolocation) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Geolocation is not supported by your browser.",
        })
        setIsLocating(false)
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDocumentNonBlocking(profileRef, {
            ...baseProfile,
            isNearbyVisible: true,
            lastLocation: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
          }, { merge: true })
          setIsLocating(false)
          toast({ title: "Nearby Mode On", description: "You are now visible to others nearby." })
        },
        (error) => {
          setIsLocating(false)
          toast({
            variant: "destructive",
            title: "Access Denied",
            description: "Please enable location services to use this feature.",
          })
        }
      )
    } else {
      setDocumentNonBlocking(profileRef, { 
        ...baseProfile,
        isNearbyVisible: false 
      }, { merge: true })
      toast({ title: "Nearby Mode Off", description: "You are no longer visible." })
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex gap-8 relative">
          <div className="hidden lg:block">
            <SidebarNav />
          </div>

          <div className="flex-1 py-6 lg:ml-64 xl:mr-80 max-w-2xl mx-auto w-full">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Radar className="h-6 w-6 text-primary" />
                  <h1 className="text-2xl font-headline font-bold">Find Me Nearby</h1>
                </div>
                <div className="flex items-center space-x-4">
                  {!isOnline && (
                    <Badge variant="destructive" className="animate-pulse flex items-center gap-1">
                      <WifiOff className="h-3 w-3" />
                      Offline Mode
                    </Badge>
                  )}
                  {isOnline && (
                    <Badge variant="secondary" className="bg-green-50 text-green-600 border-green-200 flex items-center gap-1">
                      <Wifi className="h-3 w-3" />
                      Live
                    </Badge>
                  )}
                  <div className="flex items-center space-x-3 bg-white p-2 px-4 rounded-full shadow-sm border">
                    <Label htmlFor="nearby-toggle" className="text-xs font-semibold">Discovery</Label>
                    <Switch 
                      id="nearby-toggle" 
                      checked={profile?.isNearbyVisible || false}
                      onCheckedChange={handleToggleNearby}
                      disabled={isLocating}
                    />
                  </div>
                </div>
              </div>

              {!isOnline && (
                <Card className="bg-amber-50 border-amber-200">
                  <CardContent className="p-4 flex items-center gap-3">
                    <WifiOff className="h-5 w-5 text-amber-600" />
                    <p className="text-xs text-amber-700 font-medium">
                      You are currently offline. Local cache will be used, but discovery updates require an internet connection.
                    </p>
                  </CardContent>
                </Card>
              )}

              {!profile?.isNearbyVisible ? (
                <Card className="border-dashed border-2 bg-muted/20">
                  <CardContent className="p-12 text-center space-y-4">
                    <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto">
                      <Navigation className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold">Discovery Mode is Off</h2>
                    <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                      Toggle on discovery to see other explorers currently in your area and let them find you.
                    </p>
                    <Button 
                      className="bg-primary" 
                      onClick={() => handleToggleNearby(true)}
                      disabled={isLocating}
                    >
                      {isLocating && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                      Start Scanning
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-4 flex items-center space-x-3">
                      <div className="animate-pulse bg-primary h-3 w-3 rounded-full" />
                      <p className="text-sm font-medium">
                        {isOnline ? "Scanning for active explorers..." : "Displaying cached results..."}
                      </p>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 gap-4">
                    {nearbyUsers?.filter(u => u.id !== user?.uid).map((nearbyUser) => (
                      <Card key={nearbyUser.id} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-4 flex items-center space-x-4">
                          <Avatar className="h-14 w-14">
                            <AvatarImage src={nearbyUser.profilePictureUrl || `https://picsum.photos/seed/${nearbyUser.id}/200/200`} />
                            <AvatarFallback>{nearbyUser.username?.[0] || "U"}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-bold">{nearbyUser.username}</h3>
                            <div className="flex items-center text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3 mr-1 text-primary" />
                              Active nearby
                            </div>
                          </div>
                          <Button variant="outline" size="sm" asChild>
                            <a href={`/profile/${nearbyUser.id}`}>View Profile</a>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}

                    {(!nearbyUsers || nearbyUsers.length <= (user ? 1 : 0)) && !isNearbyLoading && (
                      <div className="text-center py-12 text-muted-foreground italic">
                        No other explorers found nearby yet. Be the first!
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <TrendingSidebar />
        </div>
      </main>
    </div>
  )
}
