"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function PharmacySignupForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      
      router.push("/pharmacy-verification")
    }, 2000)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 py-4">
      <div className="space-y-2">
        <Label htmlFor="pharmacy-name">Pharmacy Name</Label>
        <Input id="pharmacy-name" placeholder="City Pharmacy" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="license">Pharmacy License Number</Label>
        <Input id="license" placeholder="License number" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" placeholder="contact@citypharmacy.com" type="email" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone number</Label>
        <Input id="phone" placeholder="+998 XX XXX XX XX" type="tel" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Physical Address</Label>
        <Textarea id="address" placeholder="Full address including city and postal code" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="delivery">Delivery Options</Label>
        <Textarea
          id="delivery"
          placeholder="Describe your delivery services, areas covered, and estimated delivery times"
          className="min-h-[100px]"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <Input id="confirm-password" type="password" required />
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Creating account..." : "Create Pharmacy Account"}
      </Button>
    </form>
  )
}

