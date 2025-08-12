"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AppointmentBooking({ doctor }: { doctor: any }) {
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [timeSlot, setTimeSlot] = useState<string | undefined>(undefined)
  const [consultationType, setConsultationType] = useState<string>("video")
  const [isLoading, setIsLoading] = useState(false)

  // Generate available time slots for the selected date
  const getAvailableTimeSlots = () => {
    if (!date) return []

    const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "long" })
    const daySchedule = doctor.availableTimes.find((d : any) => d.day === dayOfWeek)

    return daySchedule ? daySchedule.times : []
  }

  const availableTimeSlots: string[] = getAvailableTimeSlots()

  const handleBookAppointment = () => {
    if (!date || !timeSlot) {
      
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      
    }, 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Book an Appointment</CardTitle>
        <CardDescription>Select date, time and consultation type</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="mb-2 block">Select Date</Label>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="border rounded-md"
            disabled={(date) => {
              // Disable past dates
              const today = new Date()
              today.setHours(0, 0, 0, 0)
              return date < today
            }}
          />
        </div>

        {date && availableTimeSlots.length > 0 ? (
          <div className="space-y-2">
            <Label>Select Time</Label>
            <RadioGroup value={timeSlot} onValueChange={setTimeSlot}>
              <div className="grid grid-cols-3 gap-2">
                {availableTimeSlots.map((time) => (
                  <div key={time} className="flex items-center space-x-2">
                    <RadioGroupItem value={time} id={`time-${time}`} />
                    <Label htmlFor={`time-${time}`}>{time}</Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        ) : date ? (
          <div className="text-center py-4 text-muted-foreground">
            No available slots for the selected date. Please choose another date.
          </div>
        ) : null}

        <div className="space-y-2">
          <Label>Consultation Type</Label>
          <Select value={consultationType} onValueChange={setConsultationType}>
            <SelectTrigger>
              <SelectValue placeholder="Select consultation type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="video">Video Call</SelectItem>
              <SelectItem value="chat">Chat</SelectItem>
              <SelectItem value="in-person">In-Person Visit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Reason for Visit</Label>
          <Textarea placeholder="Briefly describe your symptoms or reason for consultation" />
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between mb-2">
            <span>Consultation Fee</span>
            <span className="font-medium">{doctor.price.toLocaleString()} UZS</span>
          </div>
          {consultationType === "in-person" && (
            <div className="text-sm text-muted-foreground">* In-person visits are at {doctor.location}</div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleBookAppointment} disabled={!date || !timeSlot || isLoading}>
          {isLoading ? "Processing..." : "Book Appointment"}
        </Button>
      </CardFooter>
    </Card>
  )
}

