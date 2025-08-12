import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Facebook, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"

interface TeamMemberProps {
  name: string
  role: string
  bio: string
  image: string
}

export default function TeamMember({ name, role, bio, image }: TeamMemberProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-64 w-full">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="text-primary font-medium mb-2">{role}</p>
        <p className="text-muted-foreground mb-4">{bio}</p>
        <div className="flex space-x-4">
          <Link href="#" className="text-muted-foreground hover:text-primary">
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            <Facebook className="h-5 w-5" />
            <span className="sr-only">Facebook</span>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

