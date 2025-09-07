"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { SuccessModal } from "@/components/success-modal"

const countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Democratic Republic of the Congo",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Ivory Coast",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
]

interface UserDataFormProps {
  hasSeenRules: boolean
}

export function UserDataForm({ hasSeenRules }: UserDataFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    instaHandle: "",
    country: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!hasSeenRules) {
      toast({
        title: "Please Read Rules",
        description: "You must scroll down and read the rules before submitting.",
        variant: "destructive",
      })
      return
    }

    if (!formData.name || !formData.instaHandle || !formData.country) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before submitting.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("https://mr-wheel-decides-backend.onrender.com/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          instagramHandle: formData.instaHandle.startsWith("@") ? formData.instaHandle : `@${formData.instaHandle}`,
          country: formData.country,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setShowSuccessModal(true)
        setFormData({ name: "", instaHandle: "", country: "" })
        toast({
          title: "Success!",
          description: "Your entry has been submitted successfully!",
        })
      } else {
        if (response.status === 409) {
          toast({
            title: "Instagram Handle Taken",
            description: "This Instagram handle is already registered. Please use a different one.",
            variant: "destructive",
          })
        } else if (response.status === 400) {
          toast({
            title: "Validation Error",
            description: data.message || "Please check your information and try again.",
            variant: "destructive",
          })
        } else {
          throw new Error(data.message || "Failed to submit")
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit your information. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Card className="w-full max-w-xs mx-auto shadow-2xl border-2 border-primary/40 bg-card/95 backdrop-blur-sm">
        <CardHeader className="text-center bg-primary text-primary-foreground rounded-t-lg border-b-2 border-primary/60 pb-2 pt-3">
          <CardTitle className="text-base font-semibold text-balance tracking-normal">Entry Form</CardTitle>
          <CardDescription className="text-primary-foreground/90 text-pretty font-medium text-xs tracking-normal">
            Participate for $100 prize giveaway
          </CardDescription>
        </CardHeader>
        <CardContent className="p-3 space-y-2">
          <div className="text-center py-1">
            <p className="text-green-400 text-sm font-semibold animate-pulse tracking-wide">↓ Scroll down to rules ↓</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2">
            <Input
              id="name"
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-input text-foreground border-primary/30 focus:border-primary focus:ring-primary/20 h-9 text-sm"
              required
            />

            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                @
              </span>
              <Input
                id="instaHandle"
                type="text"
                placeholder="instagram_handle"
                value={formData.instaHandle}
                onChange={(e) => setFormData({ ...formData, instaHandle: e.target.value })}
                className="bg-input text-foreground border-primary/30 focus:border-primary focus:ring-primary/20 pl-8 h-9 text-sm"
                required
              />
            </div>

            <Select
              value={formData.country}
              onValueChange={(value) => setFormData({ ...formData, country: value })}
              required
            >
              <SelectTrigger className="bg-input text-foreground border-primary/30 focus:border-primary focus:ring-primary/20 h-9 text-sm">
                <SelectValue placeholder="Select Country" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-primary/30">
                {countries.map((country) => (
                  <SelectItem key={country} value={country} className="text-popover-foreground text-sm">
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              type="submit"
              disabled={isSubmitting || !hasSeenRules}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 transition-all duration-200 hover:shadow-lg border-2 border-primary/60 hover:border-primary h-9 text-sm disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : hasSeenRules ? "Submit" : "Read Rules First"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <SuccessModal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} />
    </>
  )
}
