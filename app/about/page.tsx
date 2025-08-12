import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Award, CheckCircle, Heart, Shield, Users } from "lucide-react"
import TeamMember from "../../components/team-member"

export const metadata: Metadata = {
  title: "About Us - MedConsult Uzbekistan",
  description: "Learn about our mission to improve healthcare access in Uzbekistan",
}

export default function AboutPage() {
  return (
    <div className="container py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/2">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">About MedConsult Uzbekistan</h1>
            <p className="text-lg text-muted-foreground mb-6">
              We're on a mission to transform healthcare in Uzbekistan by connecting patients with qualified doctors
              through technology.
            </p>
            <p className="text-muted-foreground">
              Founded in 2023, MedConsult aims to bridge the gap between patients and healthcare providers, especially
              in remote areas where access to quality healthcare is limited.
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/med1.webp?height=400&width=600"
              alt="Medical team"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Heart className="mr-2 h-6 w-6 text-primary" /> Our Mission
              </h2>
              <p className="text-muted-foreground">
                To provide accessible, affordable, and high-quality healthcare services to all citizens of Uzbekistan,
                regardless of their location, through innovative technology and a network of dedicated healthcare
                professionals.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Award className="mr-2 h-6 w-6 text-primary" /> Our Vision
              </h2>
              <p className="text-muted-foreground">
                To become the leading telemedicine platform in Central Asia, revolutionizing healthcare delivery and
                improving health outcomes for millions of people through technology-enabled care.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Why Choose MedConsult</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 border rounded-lg">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Qualified Doctors</h3>
            <p className="text-muted-foreground">
              All doctors on our platform are verified professionals with proper credentials and experience.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 border rounded-lg">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Platform</h3>
            <p className="text-muted-foreground">
              Your medical data is encrypted and protected with the highest security standards.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 border rounded-lg">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Convenience</h3>
            <p className="text-muted-foreground">
              Access healthcare services 24/7 from the comfort of your home, saving time and travel.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Leadership Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TeamMember
            name="Dr. Alisher Usmanov"
            role="Founder & CEO"
            bio="Cardiologist with 20+ years of experience and a passion for healthcare innovation."
            image="/alisher.png?height=300&width=300"
          />
          <TeamMember
            name="Nodira Karimova"
            role="Chief Technology Officer"
            bio="Tech leader with experience building healthcare platforms across Central Asia."
            image="/blackOne.jpg?height=300&width=300"
          />
          <TeamMember
            name="Dr. Rustam Azimov"
            role="Medical Director"
            bio="Specialist in telemedicine implementation and medical quality assurance."
            image="/blackTwo.jpg?height=300&width=300"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="mb-16">
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              MedConsult was born from a simple observation: many people in Uzbekistan, especially in remote areas,
              struggle to access quality healthcare. Our founder, Dr. Alisher Usmanov, experienced this firsthand while
              working as a cardiologist in Tashkent.
            </p>
            <p>
              After seeing patients who had traveled for hours just for a short consultation, he envisioned a platform
              that could connect patients with doctors remotely, saving time and making healthcare more accessible.
            </p>
            <p>
              In 2023, with a team of dedicated healthcare professionals and technology experts, MedConsult was launched
              with the goal of revolutionizing healthcare delivery in Uzbekistan.
            </p>
            <p>
              Today, we're proud to connect thousands of patients with qualified doctors, provide secure storage for
              medical records, and facilitate medication delivery across the country.
            </p>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Our Partners</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex items-center justify-center p-6 border rounded-lg h-32">
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Partner logo"
              width={160}
              height={80}
              className="max-h-full"
            />
          </div>
          <div className="flex items-center justify-center p-6 border rounded-lg h-32">
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Partner logo"
              width={160}
              height={80}
              className="max-h-full"
            />
          </div>
          <div className="flex items-center justify-center p-6 border rounded-lg h-32">
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Partner logo"
              width={160}
              height={80}
              className="max-h-full"
            />
          </div>
          <div className="flex items-center justify-center p-6 border rounded-lg h-32">
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Partner logo"
              width={160}
              height={80}
              className="max-h-full"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

