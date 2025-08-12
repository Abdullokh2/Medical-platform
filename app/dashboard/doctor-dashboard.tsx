import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, FileText, MessageCircle, User, Video } from "lucide-react"

// Mock data for today's appointments
const todaysAppointments = [
  {
    id: 1,
    patientName: "Aziza Karimova",
    age: 45,
    time: "14:00",
    type: "video",
    reason: "Follow-up on heart medication",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    patientName: "Bobur Mahmudov",
    age: 32,
    time: "15:30",
    type: "in-person",
    reason: "Chest pain and shortness of breath",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 3,
    patientName: "Dilnoza Rakhimova",
    age: 28,
    time: "17:00",
    type: "chat",
    reason: "Medication questions",
    image: "/placeholder.svg?height=100&width=100",
  },
]

// Mock data for pending consultations
const pendingConsultations = [
  {
    id: 1,
    patientName: "Farkhod Tursunov",
    age: 52,
    date: "2023-12-18",
    time: "10:00",
    type: "video",
    reason: "High blood pressure concerns",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    patientName: "Gulnora Azizova",
    age: 38,
    date: "2023-12-19",
    time: "11:30",
    type: "chat",
    reason: "Medication side effects",
    image: "/placeholder.svg?height=100&width=100",
  },
]

// Mock data for recent patients
const recentPatients = [
  {
    id: 1,
    name: "Aziza Karimova",
    age: 45,
    lastVisit: "2023-12-10",
    condition: "Hypertension",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    name: "Bobur Mahmudov",
    age: 32,
    lastVisit: "2023-12-05",
    condition: "Coronary artery disease",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 3,
    name: "Dilnoza Rakhimova",
    age: 28,
    lastVisit: "2023-11-28",
    condition: "Arrhythmia",
    image: "/placeholder.svg?height=100&width=100",
  },
]

export default function DoctorDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">24</div>
            <p className="text-sm text-muted-foreground">Appointments This Week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">156</div>
            <p className="text-sm text-muted-foreground">Total Patients</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">4.9</div>
            <p className="text-sm text-muted-foreground">Average Rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">12,500,000</div>
            <p className="text-sm text-muted-foreground">Earnings (UZS)</p>
          </CardContent>
        </Card>
      </section>

      {/* Today's Appointments */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Today's Appointments</CardTitle>
            <CardDescription>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {todaysAppointments.length > 0 ? (
              <div className="space-y-4">
                {todaysAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={appointment.image || "/placeholder.svg"}
                        alt={appointment.patientName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{appointment.patientName}</h3>
                      <p className="text-sm text-muted-foreground">Age: {appointment.age}</p>
                      <div className="flex items-center gap-4 mt-2">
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
                      <div className="mt-2 text-sm">
                        <span className="font-medium">Reason:</span> {appointment.reason}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline">View Records</Button>
                      {appointment.type === "video" && (
                        <Button>
                          <Video className="h-4 w-4 mr-2" /> Start
                        </Button>
                      )}
                      {appointment.type === "chat" && (
                        <Button>
                          <MessageCircle className="h-4 w-4 mr-2" /> Chat
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">You don't have any appointments scheduled for today</p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Pending Consultations */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Pending Consultations</CardTitle>
            <CardDescription>Upcoming appointments with patients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingConsultations.map((consultation) => (
                <div key={consultation.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={consultation.image || "/placeholder.svg"}
                      alt={consultation.patientName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{consultation.patientName}</h3>
                    <p className="text-sm text-muted-foreground">Age: {consultation.age}</p>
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
                    <div className="mt-2 text-sm">
                      <span className="font-medium">Reason:</span> {consultation.reason}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">View Records</Button>
                    <Button variant="outline">Reschedule</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/doctor/appointments">View All Appointments</Link>
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* Recent Patients */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle>Recent Patients</CardTitle>
            <CardDescription>Patients you've consulted recently</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Image src={patient.image || "/placeholder.svg"} alt={patient.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{patient.name}</h3>
                    <p className="text-sm text-muted-foreground">Age: {patient.age}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        Last visit:{" "}
                        {new Date(patient.lastVisit).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="font-medium">Condition:</span> {patient.condition}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">Medical Records</Button>
                    <Button variant="outline">
                      <FileText className="h-4 w-4 mr-2" /> Prescriptions
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/doctor/patients">View All Patients</Link>
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}

