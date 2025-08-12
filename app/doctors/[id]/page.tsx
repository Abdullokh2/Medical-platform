import type { Metadata } from "next"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, MessageCircle, Star, Video } from "lucide-react"
import DoctorReviews from "./doctor-reviews"
import AppointmentBooking from "./appointment-booking"

export const metadata: Metadata = {
  title: "Doctor Profile - MedConsult Uzbekistan",
  description: "View doctor profile and book appointments",
}

// Mock data for a single doctor
const doctor = {
  id: 1,
  name: "Dr. Alisher Karimov",
  specialty: "Cardiology",
  rating: 4.9,
  reviews: 124,
  experience: 15,
  price: 150000,
  location: "Tashkent Medical Center, Tashkent",
  available: true,
  image: "/placeholder.svg?height=400&width=400",
  bio: "Dr. Alisher Karimov is a highly experienced cardiologist with over 15 years of practice. He specializes in interventional cardiology and has performed over 1000 successful procedures. Dr. Karimov received his medical degree from Tashkent Medical Academy and completed his residency at the Republican Specialized Center of Cardiology.",
  education: [
    "Tashkent Medical Academy, MD",
    "Republican Specialized Center of Cardiology, Residency",
    "Moscow State Medical University, Cardiology Fellowship",
  ],
  languages: ["Uzbek", "Russian", "English"],
  specializations: [
    "Interventional Cardiology",
    "Cardiac Imaging",
    "Heart Failure Management",
    "Preventive Cardiology",
  ],
  availableTimes: [
    { day: "Monday", times: ["09:00", "11:00", "14:00", "16:00"] },
    { day: "Tuesday", times: ["10:00", "13:00", "15:00"] },
    { day: "Wednesday", times: ["09:00", "12:00", "17:00"] },
    { day: "Thursday", times: ["11:00", "14:00", "16:00"] },
    { day: "Friday", times: ["09:00", "13:00", "15:00"] },
  ],
}

// ✅ Updated to work with Next.js 15 type changes
export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params // still works with your DoctorReviews & appointment booking

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="relative w-full md:w-[200px] h-[200px] flex-shrink-0">
                  <Image
                    src={doctor.image || "/placeholder.svg"}
                    alt={doctor.name}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h1 className="text-2xl font-bold">{doctor.name}</h1>
                    <div className="flex items-center mt-2 md:mt-0">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 mr-1" />
                      <span className="font-medium">{doctor.rating}</span>
                      <span className="text-muted-foreground text-sm ml-1">
                        ({doctor.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  <p className="text-primary font-medium mb-4">{doctor.specialty}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <span>{doctor.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <span>{doctor.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {doctor.languages.map((language) => (
                      <Badge key={language} variant="secondary">
                        {language}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button className="flex-1">
                      <Calendar className="mr-2 h-4 w-4" /> Book Appointment
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <MessageCircle className="mr-2 h-4 w-4" /> Chat
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Video className="mr-2 h-4 w-4" /> Video Call
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="about" className="mt-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="availability">Availability</TabsTrigger>
            </TabsList>
            <TabsContent value="about" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>About Dr. Alisher Karimov</CardTitle>
                  <CardDescription>
                    Professional background and specializations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Biography</h3>
                    <p>{doctor.bio}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Education</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {doctor.education.map((edu, index) => (
                        <li key={index}>{edu}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Specializations</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      {doctor.specializations.map((spec, index) => (
                        <li key={index}>{spec}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reviews" className="mt-4">
              <DoctorReviews doctorId={id} />
            </TabsContent>
            <TabsContent value="availability" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Available Appointment Slots</CardTitle>
                  <CardDescription>
                    Select a day and time to book your appointment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {doctor.availableTimes.map((day) => (
                      <div key={day.day}>
                        <h3 className="font-semibold mb-2">{day.day}</h3>
                        <div className="flex flex-wrap gap-2">
                          {day.times.map((time) => (
                            <Button key={time} variant="outline" size="sm">
                              {time}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div>
          <AppointmentBooking doctor={doctor} />
        </div>
      </div>
    </div>
  )
}
