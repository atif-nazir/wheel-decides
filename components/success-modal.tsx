"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-2 border-primary/40">
        <DialogHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-bold text-primary">Form Submitted!</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-center">
          <p className="text-foreground">
            Thank you for participating in our $100 prize giveaway! Your entry has been successfully submitted.
          </p>

          {/* Ad space in modal */}
          <div className="my-4 p-4 bg-muted/20 border border-primary/20 rounded">
            <div className="text-muted-foreground text-sm">Advertisement</div>
          </div>

          <Button onClick={onClose} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
