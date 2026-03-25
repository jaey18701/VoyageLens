'use client';

import * as React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Calendar, MapPin, Shield, Moon, Bell, Lock, User as UserIcon } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format } from "date-fns";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const avatar = PlaceHolderImages.find(img => img.id === 'user-avatar-1');

  // Mock data for display if not logged in or during prototyping
  const mockProfile = {
    username: "TravelExplorer",
    bio: "Passionate about discovering hidden gems around the globe. 🌍✨",
    dateJoined: new Date().toISOString(),
    accountCreationLocation: "London, UK",
    darkModeEnabled: false,
    isPrivate: false,
  };

  const profileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(useFirebase().firestore, "userProfiles", user.uid);
  }, [user]);

  const { data: profileData } = useDoc(profileRef);
  const profile = profileData || (user ? null : mockProfile);

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container max-w-4xl mx-auto py-8 px-4">
        <div className="space-y-8">
          {/* Header Section */}
          <section className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
              <AvatarImage src={avatar?.imageUrl} />
              <AvatarFallback>UN</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left space-y-2">
              <h1 className="text-3xl font-bold">{profile?.username || "Adventurer"}</h1>
              <p className="text-muted-foreground max-w-lg">
                {profile?.bio || "Tell the world about your journeys..."}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  Joined {profile?.dateJoined ? format(new Date(profile.dateJoined), 'MMMM yyyy') : 'Loading...'}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  Origin: {profile?.accountCreationLocation || 'Somewhere on Earth'}
                </div>
              </div>
            </div>
            <Button variant="outline">Edit Profile</Button>
          </section>

          <Separator />

          {/* Settings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Account Settings */}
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
                  <Switch checked={profile?.isPrivate} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Dark Mode</Label>
                    <p className="text-xs text-muted-foreground">Toggle application theme.</p>
                  </div>
                  <Switch checked={profile?.darkModeEnabled} />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-primary" />
                  Security & Privacy
                </CardTitle>
                <CardDescription>Protect your data and credentials.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Auth</Label>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security.</p>
                  </div>
                  <Button variant="ghost" size="sm">Enable</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Verified Stamps</Label>
                    <p className="text-xs text-muted-foreground">Always show verified location stamps.</p>
                  </div>
                  <Switch checked={true} disabled />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Push Notifications</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label>Email Digest</Label>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
