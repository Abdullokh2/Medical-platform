import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Mail, MapPin, Phone } from "lucide-react"


export const metadata: Metadata = {
  title: "Contact Us - MedConsult Uzbekistan",
  description: "Get in touch with our team for support or inquiries",
}

export default function ContactPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Contact Us</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Phone className="mr-2 h-5 w-5 text-primary" /> Phone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">+998 71 123 4567</p>
            <p className="text-sm text-muted-foreground mt-2">Available 24/7 for urgent medical inquiries</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mail className="mr-2 h-5 w-5 text-primary" /> Email
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">info@medconsult.uz</p>
            <p className="text-sm text-muted-foreground mt-2">We'll respond within 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="mr-2 h-5 w-5 text-primary" /> Office
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">123 Amir Temur Street</p>
            <p className="text-muted-foreground">Tashkent, Uzbekistan</p>
            <p className="text-sm text-muted-foreground mt-2">Open Monday-Friday, 9am-6pm</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
          <Card>
            <CardContent className="pt-6">
              <Tabs defaultValue="general">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="technical">Technical</TabsTrigger>
                  <TabsTrigger value="partnership">Partnership</TabsTrigger>
                </TabsList>

                <TabsContent value="general">
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="first-name">First name</Label>
                        <Input id="first-name" placeholder="John" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last-name">Last name</Label>
                        <Input id="last-name" placeholder="Doe" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john.doe@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="How can we help you?" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Please provide details about your inquiry..."
                        className="min-h-[150px]"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="technical">
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="tech-first-name">First name</Label>
                        <Input id="tech-first-name" placeholder="John" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tech-last-name">Last name</Label>
                        <Input id="tech-last-name" placeholder="Doe" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tech-email">Email</Label>
                      <Input id="tech-email" type="email" placeholder="john.doe@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="issue-type">Issue Type</Label>
                      <select
                        id="issue-type"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        required
                      >
                        <option value="">Select an issue type</option>
                        <option value="login">Login Problems</option>
                        <option value="video">Video Call Issues</option>
                        <option value="payment">Payment Problems</option>
                        <option value="app">Mobile App Issues</option>
                        <option value="other">Other Technical Issue</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tech-message">Describe the Issue</Label>
                      <Textarea
                        id="tech-message"
                        placeholder="Please provide details about the technical issue you're experiencing..."
                        className="min-h-[150px]"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Submit Technical Support Request
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="partnership">
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="company-name">Company Name</Label>
                      <Input id="company-name" placeholder="Company Ltd." required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-person">Contact Person</Label>
                      <Input id="contact-person" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partner-email">Email</Label>
                      <Input id="partner-email" type="email" placeholder="john.doe@company.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partner-phone">Phone</Label>
                      <Input id="partner-phone" placeholder="+998 XX XXX XX XX" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partnership-type">Partnership Type</Label>
                      <select
                        id="partnership-type"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        required
                      >
                        <option value="">Select partnership type</option>
                        <option value="hospital">Hospital/Clinic</option>
                        <option value="pharmacy">Pharmacy</option>
                        <option value="insurance">Insurance Provider</option>
                        <option value="tech">Technology Provider</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partnership-message">Partnership Details</Label>
                      <Textarea
                        id="partnership-message"
                        placeholder="Please provide details about your partnership proposal..."
                        className="min-h-[150px]"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Submit Partnership Inquiry
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I book an appointment with a doctor?</AccordionTrigger>
              <AccordionContent>
                You can book an appointment by searching for a doctor on our platform, viewing their profile, and
                selecting an available time slot. You'll need to create an account if you don't already have one.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What types of consultations are available?</AccordionTrigger>
              <AccordionContent>
                We offer three types of consultations: video calls, chat consultations, and in-person visits. You can
                choose the option that works best for you when booking your appointment.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How much does a consultation cost?</AccordionTrigger>
              <AccordionContent>
                Consultation fees vary depending on the doctor's specialty, experience, and the type of consultation.
                You can see the exact fee on each doctor's profile before booking.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Is my medical data secure?</AccordionTrigger>
              <AccordionContent>
                Yes, we take data security very seriously. All your medical data is encrypted and stored securely. Only
                you and the healthcare providers you authorize can access your information.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>How do I get my prescribed medications?</AccordionTrigger>
              <AccordionContent>
                After your consultation, if the doctor prescribes medication, you can order it directly through our
                platform. We partner with pharmacies across Uzbekistan to deliver medications to your door.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>Can I use insurance with MedConsult?</AccordionTrigger>
              <AccordionContent>
                Yes, we work with several insurance providers in Uzbekistan. You can add your insurance information to
                your profile, and we'll automatically apply coverage to eligible consultations.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>How do I become a doctor on the platform?</AccordionTrigger>
              <AccordionContent>
                If you're a licensed medical professional, you can apply to join our platform by creating a doctor
                account and submitting your credentials for verification. Our team will review your application and
                contact you.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>What if I need technical support during a video consultation?</AccordionTrigger>
              <AccordionContent>
                We have a 24/7 technical support team available. If you experience any issues during a video
                consultation, you can use the "Get Help" button in the video interface or contact our support team
                directly.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="mt-8 p-6 bg-primary/10 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Need Urgent Medical Help?</h3>
            <p className="mb-4">For medical emergencies, please call the emergency services directly:</p>
            <div className="text-xl font-bold">103</div>
            <p className="text-sm text-muted-foreground mt-2">
              MedConsult is not an emergency service. If you're experiencing a medical emergency, please call 103
              immediately or go to your nearest emergency room.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden h-[400px] relative">
        {/* In a real implementation, this would be an actual map */}
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <p className="text-muted-foreground">Interactive Map Would Be Displayed Here</p>
        </div>
      </div>
    </div>
  )
}

