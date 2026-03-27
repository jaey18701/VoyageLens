'use client';

import * as React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useDoc, useMemoFirebase, useCollection } from "@/firebase";
import { doc, collection, query, where } from "firebase/firestore";
import { Calendar, MapPin, Shield, User as UserIcon, Navigation, Radar, ShieldCheck, Sparkles, CreditCard, HeartPulse, Bookmark } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useFirebase } from '@/firebase/provider';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';
import { PostCard } from '@/components/social/PostCard';

export default function ProfilePage() {
  const { user } = useUser();
  const { firestore } = useFirebase();
  const avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-1');

  const profileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, "userProfiles", user.uid);
  }, [user, firestore]);

  const { data: profile } = useDoc(profileRef);

  const followingQuery = useMemoFirebase(() => {
    if (!profile?.followedUserIds?.length) return null;
    return query(collection(firestore, "userProfiles"), where("id", "in", profile.followedUserIds));
  }, [profile?.followedUserIds, firestore]);

  const followersQuery = useMemoFirebase(() => {
    if (!profile?.followerUserIds?.length) return null;
    return query(collection(firestore, "userProfiles"), where("id", "in", profile.followerUserIds));
  }, [profile?.followerUserIds, firestore]);

  const bookmarksQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, "userProfiles", user.uid, "bookmarks");
  }, [user, firestore]);

  const { data: followingList } = useCollection(followingQuery);
  const { data: followersList } = useCollection(followersQuery);
  const { data: bookmarksList } = useCollection(bookmarksQuery);

  const handleToggleSetting = (field: string, value: boolean) => {
    if (!profileRef || !user) return;
    setDocumentNonBlocking(profileRef, { 
      id: user.uid,
      [field]: value 
    }, { merge: true });
  };

  const handleToggleNearby = (value: boolean) => {
    if (!profileRef || !user) return;
    
    const baseData = {
      id: user.uid,
      username: profile?.username || user.displayName || `Explorer_${user.uid.slice(0, 5)}`,
      dateJoined: profile?.dateJoined || new Date().toISOString(),
      accountCreationLocation: profile?.accountCreationLocation || "Unknown",
    };

    if (value) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
          setDocumentNonBlocking(profileRef, {
            ...baseData,
            isNearbyVisible: true,
            lastLocation: { latitude: pos.coords.latitude, longitude: pos.coords.longitude }
          }, { merge: true });
          toast({ title: "Nearby Mode Enabled", description: "Other users can now see you nearby." });
        });
      }
    } else {
      setDocumentNonBlocking(profileRef, { 
        ...baseData,
        isNearbyVisible: false 
      }, { merge: true });
      toast({ title: "Nearby Mode Disabled" });
    }
  };

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8">
          <Card className="max-w-md w-full text-center">
            <CardHeader>
              <CardTitle>Sign in Required</CardTitle>
              <CardDescription>Please sign in to view your profile and settings.</CardDescription>
            </CardHeader>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container max-w-5xl mx-auto py-8 px-4">
        <div className="space-y-8">
          <section className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
                <AvatarImage src={profile?.profilePictureUrl || avatar?.imageUrl} />
                <AvatarFallback>{profile?.username?.[0] || 'U'}</AvatarFallback>
              </Avatar>
              {profile?.isPremium && (
                <div className="absolute bottom-0 right-0 bg-amber-400 p-2 rounded-full border-2 border-white shadow-lg">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <h1 className="text-3xl font-bold">{profile?.username || "Adventurer"}</h1>
                {profile?.isPremium && <span className="text-xs font-bold bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full uppercase tracking-wider">Premium</span>}
              </div>
              <p className="text-muted-foreground max-w-lg">
                {profile?.bio || "Tell the world about your journeys..."}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  Joined {profile?.dateJoined ? format(new Date(profile.dateJoined), 'MMMM yyyy') : 'Recently'}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  Origin: {profile?.accountCreationLocation || 'Somewhere on Earth'}
                </div>
              </div>
              {!profile?.isPremium && (
                <Button size="sm" className="mt-4 bg-amber-500 hover:bg-amber-600" asChild>
                  <Link href="/premium"><Sparkles className="h-4 w-4 mr-2" /> Upgrade to Premium</Link>
                </Button>
              )}
            </div>
          </section>

          <Tabs defaultValue="settings" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0 space-x-8 overflow-x-auto">
              <TabsTrigger value="settings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none">Settings</TabsTrigger>
              <TabsTrigger value="saved" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none flex items-center">
                <Bookmark className="h-4 w-4 mr-2" />
                Saved Trips ({bookmarksList?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="following" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none">Following ({profile?.followedUserIds?.length || 0})</TabsTrigger>
              <TabsTrigger value="followers" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none">Followers ({profile?.followerUserIds?.length || 0})</TabsTrigger>
            </TabsList>

            <TabsContent value="settings" className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <UserIcon className="h-5 w-5 mr-2 text-primary" />
                      Account Preferences
                    </CardTitle>
                    <CardDescription>Manage your public visibility and experience.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Private Profile</Label>
                        <p className="text-xs text-muted-foreground">Only followers can see your posts.</p>
                      </div>
                      <Switch 
                        checked={profile?.isPrivate || false} 
                        onCheckedChange={(checked) => handleToggleSetting('isPrivate', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Dark Mode</Label>
                        <p className="text-xs text-muted-foreground">Toggle application theme.</p>
                      </div>
                      <Switch 
                        checked={profile?.darkModeEnabled || false}
                        onCheckedChange={(checked) => handleToggleSetting('darkModeEnabled', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="flex items-center">
                          <Radar className="h-3 w-3 mr-2 text-primary" />
                          Nearby Discovery
                        </Label>
                        <p className="text-xs text-muted-foreground">Toggle to see others and be seen.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-primary">
                          <Link href="/nearby"><Radar className="h-4 w-4" /></Link>
                        </Button>
                        <Switch 
                          checked={profile?.isNearbyVisible || false}
                          onCheckedChange={handleToggleNearby}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-primary" />
                      Security & Policies
                    </CardTitle>
                    <CardDescription>Protect your data and credentials.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link href="/policies">
                        <ShieldCheck className="h-4 w-4 mr-2 text-primary" />
                        View Privacy Policy
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link href="/insurance">
                        <HeartPulse className="h-4 w-4 mr-2 text-red-500" />
                        Travel Insurance Listings
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link href="/premium">
                        <CreditCard className="h-4 w-4 mr-2 text-amber-500" />
                        Manage Subscription
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="saved" className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookmarksList && bookmarksList.length > 0 ? (
                  bookmarksList.map(item => (
                    <Card key={item.id} className="overflow-hidden group hover:shadow-md transition-shadow">
                      <div className="relative aspect-video">
                        <Image src={item.imageUrl} alt={item.location} fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="sm" variant="secondary" asChild>
                            <Link href="/">View on Feed</Link>
                          </Button>
                        </div>
                      </div>
                      <div className="p-4 flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-sm">{item.location}</h4>
                          <p className="text-[10px] text-muted-foreground">Saved by @{item.user?.handle}</p>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-destructive"
                          onClick={() => {
                            const ref = doc(firestore, "userProfiles", user.uid, "bookmarks", item.id);
                            deleteDocumentNonBlocking(ref);
                            toast({ title: "Removed", description: "Trip removed from saved list." });
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-2 py-12 text-center space-y-3">
                    <Bookmark className="h-12 w-12 text-muted mx-auto opacity-20" />
                    <p className="text-muted-foreground text-sm">No saved trips yet. Explore and bookmark adventures!</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="following" className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {followingList && followingList.length > 0 ? (
                  followingList.map(item => (
                    <UserCard key={item.id} profile={item} />
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-12 col-span-2">Not following anyone yet.</p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="followers" className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {followersList && followersList.length > 0 ? (
                  followersList.map(item => (
                    <UserCard key={item.id} profile={item} />
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-12 col-span-2">No followers yet.</p>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function UserCard({ profile }: { profile: any }) {
  return (
    <Card className="flex items-center p-4 space-x-4">
      <Avatar className="h-12 w-12 border">
        <AvatarImage src={profile.profilePictureUrl || `https://picsum.photos/seed/${profile.id}/100/100`} />
        <AvatarFallback>{profile.username?.[0]}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h4 className="font-bold text-sm">{profile.username}</h4>
        <p className="text-xs text-muted-foreground truncate max-w-[150px]">{profile.bio || "No bio available."}</p>
      </div>
      <Button variant="outline" size="sm" asChild>
        <Link href={`/profile/${profile.id}`}>View</Link>
      </Button>
    </Card>
  )
}

function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
  )
}
