"use client"

import { useState } from "react"
import { UserDataForm } from "@/components/user-data-form"
import { RulesModal } from "@/components/rules-modal"
import { WelcomeScreen } from "@/components/welcome-screen"

export default function Home() {
  const [hasSeenRules, setHasSeenRules] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)

  const handleRulesViewed = () => {
    setHasSeenRules(true)
  }

  if (showWelcome) {
    return <WelcomeScreen onComplete={() => setShowWelcome(false)} />
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="w-full bg-card border-b border-primary/30 py-2">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-[50px] bg-muted/20 border border-primary/20 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-xs font-medium">Banner 320x50</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-card/50 border-b border-primary/20 py-2">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-[60px] bg-muted/20 border border-primary/20 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-xs font-medium">Banner 468x60</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-background py-2">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-12 bg-card border border-primary/30 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-xs font-medium">Native Banner</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 max-w-sm">
        <UserDataForm hasSeenRules={hasSeenRules} />
      </div>

      <div className="w-full bg-card/30 py-3">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-[250px] bg-muted/20 border border-primary/20 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-sm font-medium">Banner 300x250</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-card/30 py-2">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-10 bg-muted/20 border border-primary/20 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-xs font-medium">Social Bar</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-background py-2">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-8 bg-card border border-primary/30 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-xs font-medium">Smartlink</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-card border-t border-primary/30 py-2">
        <div className="max-w-sm mx-auto px-4">
          <div className="h-[50px] bg-muted/20 border border-primary/20 rounded flex items-center justify-center">
            <div className="text-muted-foreground text-xs font-medium">Banner 320x50</div>
          </div>
        </div>
      </div>

      <div id="rules-section" className="w-full bg-card/50 border-t border-primary/30 py-6">
        <div className="max-w-sm mx-auto px-4 text-center">
          <h2 className="text-primary text-lg font-bold mb-4">Contest Rules</h2>
          <RulesModal onRulesViewed={handleRulesViewed} />
        </div>
      </div>

      <div id="popunder-trigger" className="hidden">
        Popunder
      </div>
    </main>
  )
}
