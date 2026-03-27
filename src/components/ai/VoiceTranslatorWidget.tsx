"use client"

import * as React from "react"
import { Mic, Languages, Loader2, Sparkles, Volume2, Globe, X, ArrowRightLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useUser, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { useFirebase } from "@/firebase/provider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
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

export function VoiceTranslatorWidget() {
  const { user } = useUser()
  const { firestore } = useFirebase()
  const [isOpen, setIsOpen] = React.useState(false)
  const [isRecording, setIsRecording] = React.useState(false)
  const [isTranslating, setIsTranslating] = React.useState(false)
  const [result, setResult] = React.useState<string | null>(null)
  const [sourceLang, setSourceLang] = React.useState("English")
  const [targetLang, setTargetLang] = React.useState("Spanish")

  const profileRef = useMemoFirebase(() => user ? doc(firestore, "userProfiles", user.uid) : null, [user, firestore])
  const { data: profile } = useDoc(profileRef)

  if (!profile?.isPremium) return null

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
      // Simulate AI translation process based on selected languages
      setTimeout(() => {
        setIsTranslating(false)
        if (targetLang === "Spanish") {
          setResult("Hola, ¿dónde está la estación de tren más cercana?")
        } else if (targetLang === "English") {
          setResult("Hello, where is the nearest train station?")
        } else {
          setResult(`[Translated to ${targetLang}] Where is the nearest landmark?`)
        }
      }, 2000)
    } else {
      setIsRecording(true)
      setResult(null)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button 
            size="icon" 
            className="h-14 w-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 transition-transform hover:scale-110 relative"
          >
            <Languages className="h-6 w-6 text-white" />
            <div className="absolute -top-1 -right-1 bg-amber-400 rounded-full p-1 border-2 border-white shadow-sm">
              <Sparkles className="h-2 w-2 text-white" />
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[350px] p-0 border-none shadow-2xl rounded-2xl overflow-hidden mr-6 mb-4" align="end" side="top">
          <Card className="border-none">
            <CardHeader className="bg-primary text-primary-foreground p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Languages className="h-5 w-5" />
                  <CardTitle className="text-sm font-bold">AI Voice Translator</CardTitle>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription className="text-primary-foreground/80 text-[10px]">Instant speech-to-text translation for explorers.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-6 bg-white">
              <div className="flex items-center justify-between gap-2 px-2">
                <div className="flex flex-col items-center flex-1">
                  <span className="text-[8px] uppercase font-bold text-muted-foreground mb-1 tracking-widest">From</span>
                  <Select value={sourceLang} onValueChange={setSourceLang}>
                    <SelectTrigger className="w-full h-8 text-[10px] font-bold border-primary/20 bg-white">
                      <SelectValue placeholder="From" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map(lang => (
                        <SelectItem key={`from-${lang.value}`} value={lang.value}>{lang.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="mt-4 h-8 w-8 text-primary hover:bg-primary/5 shrink-0"
                  onClick={handleSwapLanguages}
                >
                  <ArrowRightLeft className="h-4 w-4" />
                </Button>

                <div className="flex flex-col items-center flex-1">
                  <span className="text-[8px] uppercase font-bold text-muted-foreground mb-1 tracking-widest">To</span>
                  <Select value={targetLang} onValueChange={setTargetLang}>
                    <SelectTrigger className="w-full h-8 text-[10px] font-bold border-primary/20 bg-white">
                      <SelectValue placeholder="To" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map(lang => (
                        <SelectItem key={`to-${lang.value}`} value={lang.value}>{lang.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center space-y-3">
                <button
                  onClick={handleRecord}
                  className={`h-20 w-20 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                    isRecording 
                    ? 'bg-red-500 scale-105 shadow-[0_0_30px_rgba(239,68,68,0.3)] animate-pulse' 
                    : 'bg-primary hover:bg-primary/90 shadow-md'
                  }`}
                >
                  <Mic className="h-8 w-8 text-white" />
                  {isRecording && (
                    <div className="absolute -inset-2 border-2 border-red-500 rounded-full animate-ping opacity-20" />
                  )}
                </button>
                <p className={`text-[10px] font-medium ${isRecording ? 'text-red-500' : 'text-muted-foreground'}`}>
                  {isRecording ? 'Listening... Tap to stop' : 'Tap to start speaking'}
                </p>
              </div>

              {isTranslating && (
                <div className="flex flex-col items-center space-y-2 py-4">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  <p className="text-[10px] italic text-muted-foreground">AI is processing your voice...</p>
                </div>
              )}

              {result && (
                <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 space-y-2 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-bold text-primary uppercase tracking-wider">{targetLang} Translation</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-primary"><Volume2 className="h-3 w-3" /></Button>
                  </div>
                  <p className="text-sm font-bold leading-tight">{result}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </PopoverContent>
      </Popover>
    </div>
  )
}
