"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Calendar, MessageCircle, Video } from "lucide-react"

// Mock data for doctors
const mockDoctors = [
  {
    id: 1,
    name: "Dr. Alisher Karimov",
    specialty: "Cardiology",
    rating: 4.9,
    reviews: 124,
    experience: 15,
    price: 150000,
    location: "Tashkent",
    available: true,
    image: "/alisher.png?height=100&width=70",
  },
  {
    id: 2,
    name: "Dr. Nodira Azimova",
    specialty: "Pediatrics",
    rating: 4.8,
    reviews: 98,
    experience: 12,
    price: 120000,
    location: "Tashkent",
    available: true,
    image: "/blackOne.jpg?height=500&width=200",
  },
  {
    id: 3,
    name: "Dr. Rustam Umarov",
    specialty: "Neurology",
    rating: 4.7,
    reviews: 87,
    experience: 10,
    price: 180000,
    location: "Samarkand",
    available: false,
    image: "/blackTwo.jpg?height=500&width=200",
  },
  {
    id: 4,
    name: "Dr. Dilnoza Rakhimova",
    specialty: "Dermatology",
    rating: 4.9,
    reviews: 156,
    experience: 14,
    price: 160000,
    location: "Tashkent",
    available: true,
    image: "/doctorRss.jpg?height=100&width=70",
  },
  {
    id: 5,
    name: "Dr. Jahongir Tursunov",
    specialty: "General Practice",
    rating: 4.6,
    reviews: 72,
    experience: 8,
    price: 100000,
    location: "Bukhara",
    available: true,
    image: "/tursunov.jpg?height=500px",
  },
  {
    id: 6,
    name: "Dr. Malika Yusupova",
    specialty: "Obstetrics & Gynecology",
    rating: 4.8,
    reviews: 113,
    experience: 11,
    price: 140000,
    location: "Fergana",
    available: true,
    image: "/malika.jpg?height=500&width=200",
  },
]

export default function DoctorList() {
  const [doctors, setDoctors] = useState(mockDoctors)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="animate-pulse">
            <div className="h-[300px] bg-gray-200 rounded-t-lg"></div>
            <CardContent className="p-6">
              <div className="h-6 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </CardContent>
            <CardFooter className="flex justify-between p-6 pt-0">
              <div className="h-10 bg-gray-200 rounded w-full"></div>
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {doctors.map((doctor) => (
        <Card key={doctor.id} className="overflow-hidden">
          <div className="relative h-[200px]">
            <Image src={doctor.image || "/placeholder.svg"} alt={doctor.name} fill className="object-cover" />
            {doctor.available && <Badge className="absolute top-2 right-2 bg-green-500">Available Now</Badge>}
          </div>
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">{doctor.name}</h3>
                <p className="text-muted-foreground">{doctor.specialty}</p>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
                <span className="font-medium">{doctor.rating}</span>
                <span className="text-muted-foreground text-sm ml-1">({doctor.reviews})</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Experience</span>
                <span>{doctor.experience} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location</span>
                <span>{doctor.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Consultation Fee</span>
                <span className="font-medium">{doctor.price.toLocaleString()} UZS</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-3">
            <Button className="w-full" asChild>
              <Link href={`/doctors/${doctor.id}`}>View Profile</Link>
            </Button>
            <div className="flex gap-2 w-full">
              <Button variant="outline" size="icon" className="flex-1">
                <Calendar className="h-4x w-4" />
                <span className="sr-only">Book Appointment</span>
              </Button>
              <Button variant="outline" size="icon" className="flex-1">
                <MessageCircle className="h-4 w-4" />
                <span className="sr-only">Chat</span>
              </Button>
              <Button variant="outline" size="icon" className="flex-1">
                <Video className="h-4 w-4" />
                <span className="sr-only">Video Call</span>
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

