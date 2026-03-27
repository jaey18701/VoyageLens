"use client"

import * as React from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, Languages, Loader2, Sparkles, Volume2, Globe, ArrowRightLeft } from "lucide-react"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

const LANGUAGES = [
  { label: "English", value: "English" },
  { label: "Spanish", value: "Spanish" },
  { label: "French", value: "French" },
  { label: "Japanese", value: "Japanese" },
  { label: "German", value: "German" },
  { label: "Italian", value: "Italian" },
  { label: "Chinese", value: "Chinese" },
  { label: "Arabic", value: "Arabic" },
  { label: "Portuguese", value: "Portuguese" },
  { label: "Russian", value: "Russian" },
]

export default function TranslatePage() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const [isRecording, setIsRecording] = React.useState(false)
  const [isTranslating, setIsTranslating] = React.useState(false)
  const [result, setResult] = React.useState<string | null>(null)
  const [sourceLang, setSourceLang] = React.useState("English")
  const [targetLang, setTargetLang] = React.useState("Spanish")

  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  const handleSwapLanguages = () => {
    const temp = sourceLang
    setSourceLang(targetLang)
    setTargetLang(temp)
    setResult(null)
  }

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false)
      setIsTranslating(true)
      // Simulate AI translation
      setTimeout(() => {
        setIsTranslating(false)
        if (targetLang === "Spanish") {
          setResult("Hola, ¿dónde está la estación de tren más cercana?")
        } else if (targetLang === "English") {
          setResult("Hello, where is the nearest train station?")
        } else {
          setResult(`[Translated to ${targetLang}] Hello, how can I help you today?`)
        }
      }, 2000)
    } else {
      setIsRecording(true)
      setResult(null)
    }
  }

  if (profile && !profile.isPremium) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8">
          <Card className="max-w-md w-full text-center p-8 space-y-6">
            <div className="bg-amber-100 h-16 w-16 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="h-8 w-8 text-amber-600" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Premium Feature</h2>
              <p className="text-muted-foreground">The AI Voice Translator is exclusively available for our Premium Explorers.</p>
            </div>
            <Button className="w-full bg-amber-500 hover:bg-amber-600" asChild>
              <Link href="/premium">Upgrade to Premium</Link>
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container max-w-3xl mx-auto py-12 px-4">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 text-primary">
              <Languages className="h-8 w-8" />
              <h1 className="text-3xl font-headline font-bold">Voice Translator</h1>
            </div>
            <p className="text-muted-foreground">Speak in your language and get instant written translations to bridge any gap.</p>
          </div>

          <Card className="border-none shadow-xl">
            <CardHeader className="text-center pb-2">
              <CardDescription>Select languages and hold the mic to speak.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-12">
              <div className="flex items-center justify-center gap-6">
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">From</span>
                  <Select value={sourceLang} onValueChange={setSourceLang}>
                    <SelectTrigger className="w-[140px] h-9 text-xs font-bold border-primary/20 bg-white">
                      <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map(lang => (
                        <SelectItem key={`page-from-${lang.value}`} value={lang.value}>{lang.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  variant="outline" 
                  size="icon" 
                  className="mt-6 rounded-full border-primary/20 hover:bg-primary/5"
                  onClick={handleSwapLanguages}
                >
                  <ArrowRightLeft className="h-4 w-4 text-primary" />
                </Button>

                <div className="flex flex-col items-center space-y-2">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">To</span>
                  <Select value={targetLang} onValueChange={setTargetLang}>
                    <SelectTrigger className="w-[140px] h-9 text-xs font-bold border-primary/20 bg-white">
                      <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map(lang => (
                        <SelectItem key={`page-to-${lang.value}`} value={lang.value}>{lang.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center space-y-6">
                <button
                  onClick={handleRecord}
                  className={`h-32 w-32 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                    isRecording 
                    ? 'bg-red-500 scale-110 shadow-[0_0_50px_rgba(239,68,68,0.3)] animate-pulse' 
                    : 'bg-primary hover:bg-primary/90 shadow-lg'
                  }`}
                >
                  <Mic className="h-12 w-12 text-white" />
                  {isRecording && (
                    <div className="absolute -inset-4 border-2 border-red-500 rounded-full animate-ping opacity-20" />
                  )}
                </button>
                <p className={`text-sm font-medium ${isRecording ? 'text-red-500' : 'text-muted-foreground'}`}>
                  {isRecording ? 'Listening... Tap to stop' : 'Tap to start speaking'}
                </p>
              </div>

              {isTranslating && (
                <div className="flex flex-col items-center space-y-4 py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm italic text-muted-foreground">AI is translating your voice...</p>
                </div>
              )}

              {result && (
                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{targetLang} Translation</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-primary"><Volume2 className="h-4 w-4" /></Button>
                  </div>
                  <p className="text-xl font-bold leading-relaxed">{result}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
