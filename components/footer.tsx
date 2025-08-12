"use client"

import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { useTranslations } from "./language-provider"

export default function Footer() {
  const { t } = useTranslations()

  return (
    <footer className="w-full border-t bg-background">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">{t("app.name")}</span>
            </Link>
            <p className="text-sm text-muted-foreground">{t("home.hero.description")}</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">For Patients</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/doctors" className="text-sm text-muted-foreground hover:text-primary">
                  Find a Doctor
                </Link>
              </li>
              <li>
                <Link href="/consultations" className="text-sm text-muted-foreground hover:text-primary">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link href="/medical-records" className="text-sm text-muted-foreground hover:text-primary">
                  Medical Records
                </Link>
              </li>
              <li>
                <Link href="/medications" className="text-sm text-muted-foreground hover:text-primary">
                  Order Medications
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">For Doctors</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/doctor-signup" className="text-sm text-muted-foreground hover:text-primary">
                  Join as a Doctor
                </Link>
              </li>
              <li>
                <Link href="/doctor-dashboard" className="text-sm text-muted-foreground hover:text-primary">
                  Doctor Dashboard
                </Link>
              </li>
              <li>
                <Link href="/doctor-resources" className="text-sm text-muted-foreground hover:text-primary">
                  Resources
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MedConsult Uzbekistan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

