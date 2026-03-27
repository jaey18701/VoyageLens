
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
import { Calendar, MapPin, Shield, User as UserIcon, Navigation } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useFirebase } from '@/firebase/provider';
import { toast } from '@/hooks/use-toast';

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

  const { data: followingList } = useCollection(followingQuery);
  const { data: followersList } = useCollection(followersQuery);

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
            <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
              <AvatarImage src={profile?.profilePictureUrl || avatar?.imageUrl} />
              <AvatarFallback>{profile?.username?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left space-y-2">
              <h1 className="text-3xl font-bold">{profile?.username || "Adventurer"}</h1>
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
            </div>
          </section>

          <Tabs defaultValue="settings" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0 space-x-8">
              <TabsTrigger value="settings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent shadow-none">Settings</TabsTrigger>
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
                          <Navigation className="h-3 w-3 mr-2 text-primary" />
                          Nearby Visibility
                        </Label>
                        <p className="text-xs text-muted-foreground">Allow others to see you on 'Find Me'.</p>
                      </div>
                      <Switch 
                        checked={profile?.isNearbyVisible || false}
                        onCheckedChange={handleToggleNearby}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-primary" />
                      Security & Privacy
                    </CardTitle>
                    <CardDescription>Protect your data and credentials.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/policies">View Privacy Policy</a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/help">Help Center</a>
                    </Button>
                  </CardContent>
                </Card>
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
        <a href={`/profile/${profile.id}`}>View</a>
      </Button>
    </Card>
  )
}
