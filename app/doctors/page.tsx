import type { Metadata } from "next"
import DoctorSearch from "./doctor-search"
import DoctorList from "./doctor-list"

export const metadata: Metadata = {
  title: "Find Doctors - MedConsult Uzbekistan",
  description: "Search for qualified doctors by specialty, rating, and location",
}

export default function DoctorsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Find a Doctor</h1>
      <DoctorSearch />
      <DoctorList />
    </div>
  )
}

