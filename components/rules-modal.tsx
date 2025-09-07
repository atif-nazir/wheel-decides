"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"

interface RulesModalProps {
  onRulesViewed?: () => void
}

export function RulesModal({ onRulesViewed }: RulesModalProps) {
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open && onRulesViewed) {
          onRulesViewed()
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="border-primary/30 text-primary hover:bg-primary/10 bg-transparent"
        >
          <FileText className="w-4 h-4 mr-2" />
          Rules
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-card border-2 border-primary/40 max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-primary border-b border-primary/30 pb-2">
            Contest Rules & Guidelines
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-foreground">
          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
            <h3 className="font-semibold text-primary mb-2">How to Participate:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Open form given in my bio</li>
              <li>Write your Name and Country</li>
              <li>Make sure to submit it</li>
              <li className="font-semibold text-primary">Boom!! You are In</li>
            </ol>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-primary">Contest Rules:</h3>
            <ul className="space-y-2 text-sm">
              <li>• Must be 18 years or older to participate</li>
              <li>• One entry per person</li>
              <li>• Valid Instagram account required</li>
              <li>• Winner will be selected randomly</li>
              <li>• Prize: $100 cash prize</li>
              <li>• Contest ends on specified date</li>
              <li>• Winner will be contacted via Instagram DM</li>
              <li>• Must respond within 48 hours to claim prize</li>
            </ul>
          </div>

          <div className="bg-muted/20 border border-primary/20 rounded p-3">
            <p className="text-xs text-muted-foreground">
              By participating, you agree to these terms and conditions. Contest void where prohibited by law.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
