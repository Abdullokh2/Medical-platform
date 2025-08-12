import type { Metadata } from "next"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PatientDashboard from "./patient-dashboard"
import DoctorDashboard from "./doctor-dashboard"

export const metadata: Metadata = {
  title: "Dashboard - MedConsult Uzbekistan",
  description: "Manage your medical consultations and appointments",
}

export default function DashboardPage() {
  // In a real app, you would determine the user type from authentication
  // For this example, we'll show both dashboards with tabs

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <Tabs defaultValue="patient" className="space-y-8">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="patient">Patient View</TabsTrigger>
          <TabsTrigger value="doctor">Doctor View</TabsTrigger>
        </TabsList>

        <TabsContent value="patient">
          <PatientDashboard />
        </TabsContent>

        <TabsContent value="doctor">
          <DoctorDashboard />
        </TabsContent>
      </Tabs>
    </div>
  )
}

