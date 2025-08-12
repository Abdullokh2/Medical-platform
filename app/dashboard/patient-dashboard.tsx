import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, FileText, MessageCircle, PlusCircle, User, Video } from "lucide-react"

// Mock data for upcoming appointments
const upcomingAppointments = [
  {
    id: 1,
    doctorName: "Dr. Alisher Karimov",
    specialty: "Cardiology",
    date: "2023-12-20",
    time: "14:00",
    type: "video",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    doctorName: "Dr. Nodira Azimova",
    specialty: "Pediatrics",
    date: "2023-12-25",
    time: "10:30",
    type: "in-person",
    image: "/placeholder.svg?height=100&width=100",
  },
]

// Mock data for recent consultations
const recentConsultations = [
  {
    id: 1,
    doctorName: "Dr. Rustam Umarov",
    specialty: "Neurology",
    date: "2023-12-05",
    time: "16:00",
    type: "chat",
    diagnosis: "Tension headache",
    prescription: true,
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    doctorName: "Dr. Dilnoza Rakhimova",
    specialty: "Dermatology",
    date: "2023-11-28",
    time: "11:00",
    type: "video",
    diagnosis: "Contact dermatitis",
    prescription: true,
    image: "/placeholder.svg?height=100&width=100",
  },
]

export default function PatientDashboard() {
  return (
    <div className="space-y-8">
      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-primary/10 text-primary mb-2">
              <User className="h-6 w-6" />
            </Button>
            <h3 className="font-medium">My Profile</h3>
            <p className="text-sm text-muted-foreground">View and edit your profile</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-primary/10 text-primary mb-2">
              <FileText className="h-6 w-6" />
            </Button>
            <h3 className="font-medium">Medical Records</h3>
            <p className="text-sm text-muted-foreground">Access your health data</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-primary/10 text-primary mb-2">
              <PlusCircle className="h-6 w-6" />
            </Button>
            <h3 className="font-medium">New Consultation</h3>
            <p className="text-sm text-muted-foreground">Book a doctor appointment</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-primary/10 text-primary mb-2">
              <MessageCircle className="h-6 w-6" />
            </Button>
            <h3 className="font-medium">Messages</h3>
            <p className="text-sm text-muted-foreground">Chat with your doctors</p>
          </CardContent>
        </Card>
      </section>

      {/* Upcoming Appointments */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>Your scheduled consultations with doctors</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={appointment.image || "/placeholder.svg"}
                        alt={appointment.doctorName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{appointment.doctorName}</h3>
                      <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center text-sm">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(appointment.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </div>
                        <div className="flex items-center text-sm">
                          <Clock className="h-4 w-4 mr-1" />
                          {appointment.time}
                        </div>
                        <Badge variant="outline">
                          {appointment.type === "video" ? (
                            <>
                              <Video className="h-3 w-3 mr-1" /> Video Call
                            </>
                          ) : appointment.type === "chat" ? (
                            <>
                              <MessageCircle className="h-3 w-3 mr-1" /> Chat
                            </>
                          ) : (
                            <>
                              <User className="h-3 w-3 mr-1" /> In-Person
                            </>
                          )}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {appointment.type === "video" && (
                        <Button>
                          <Video className="h-4 w-4 mr-2" /> Join
                        </Button>
                      )}
                      {appointment.type === "chat" && (
                        <Button>
                          <MessageCircle className="h-4 w-4 mr-2" /> Chat
                        </Button>
                      )}
                      <Button variant="outline">Reschedule</Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">You don't have any upcoming appointments</p>
                <Button asChild>
                  <Link href="/doctors">Find a Doctor</Link>
                </Button>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/appointments">View All Appointments</Link>
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* Recent Consultations */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Recent Consultations</CardTitle>
            <CardDescription>Your past medical consultations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentConsultations.map((consultation) => (
                <div key={consultation.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={consultation.image || "/placeholder.svg"}
                      alt={consultation.doctorName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{consultation.doctorName}</h3>
                    <p className="text-sm text-muted-foreground">{consultation.specialty}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(consultation.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      <div className="flex items-center text-sm">
                        <Clock className="h-4 w-4 mr-1" />
                        {consultation.time}
                      </div>
                      <Badge variant="outline">
                        {consultation.type === "video" ? (
                          <>
                            <Video className="h-3 w-3 mr-1" /> Video Call
                          </>
                        ) : consultation.type === "chat" ? (
                          <>
                            <MessageCircle className="h-3 w-3 mr-1" /> Chat
                          </>
                        ) : (
                          <>
                            <User className="h-3 w-3 mr-1" /> In-Person
                          </>
                        )}
                      </Badge>
                    </div>
                    {consultation.diagnosis && (
                      <div className="mt-2">
                        <span className="text-sm font-medium">Diagnosis:</span>{" "}
                        <span className="text-sm">{consultation.diagnosis}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">View Details</Button>
                    {consultation.prescription && (
                      <Button variant="outline">
                        <FileText className="h-4 w-4 mr-2" /> Prescription
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/consultations">View All Consultations</Link>
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}

