import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PatientSignupForm from "./patient-signup-form"
import DoctorSignupForm from "./doctor-signup-form"
import PharmacySignupForm from "./pharmacy-signup-form"

export const metadata: Metadata = {
  title: "Sign Up - MedConsult Uzbekistan",
  description: "Create an account to access online medical consultations",
}

export default function SignupPage() {
  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-4rem)] py-12">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold">Create an account</CardTitle>
          <CardDescription>Choose your account type to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="patient" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="patient">Patient</TabsTrigger>
              <TabsTrigger value="doctor">Doctor</TabsTrigger>
              <TabsTrigger value="pharmacy">Pharmacy</TabsTrigger>
            </TabsList>
            <TabsContent value="patient">
              <PatientSignupForm />
            </TabsContent>
            <TabsContent value="doctor">
              <DoctorSignupForm />
            </TabsContent>
            <TabsContent value="pharmacy">
              <PharmacySignupForm />
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm text-muted-foreground">
            By creating an account, you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
              Privacy Policy
            </Link>
            .
          </div>
          <div className="text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-primary underline underline-offset-4 hover:opacity-80">
              Log in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

