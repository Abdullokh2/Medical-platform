"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle, Clock, Heart, Shield, Star, Video } from "lucide-react"
import TestimonialCard from "../components/testimonial-card"
import FeatureCard from "../components/feature-card"
import { useTranslations } from "../components/language-provider"

export default function Home() {
  const { t } = useTranslations()

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 flex flex-col lg:flex-row items-center gap-6">
          <div className="flex flex-col gap-4 lg:w-1/2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
              {t("home.hero.title")}
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl">{t("home.hero.description")}</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button asChild size="lg">
                <Link href="/signup">{t("home.hero.get_started")}</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/doctors">{t("home.hero.find_doctor")}</Link>
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2">
            <Image
              src="/Doctor consulting with patient online.jpg?height=600&width=600"
              alt="Doctor consulting with patient online"
              width={600}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {t("home.features.title")}
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">{t("home.features.subtitle")}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <FeatureCard
              icon={<Video className="h-10 w-10 text-primary" />}
              title={t("home.feature.consultations.title")}
              description={t("home.feature.consultations.description")}
            />
            <FeatureCard
              icon={<Shield className="h-10 w-10 text-primary" />}
              title={t("home.feature.data.title")}
              description={t("home.feature.data.description")}
            />
            <FeatureCard
              icon={<Heart className="h-10 w-10 text-primary" />}
              title={t("home.feature.medication.title")}
              description={t("home.feature.medication.description")}
            />
            <FeatureCard
              icon={<Star className="h-10 w-10 text-primary" />}
              title={t("home.feature.ratings.title")}
              description={t("home.feature.ratings.description")}
            />
            <FeatureCard
              icon={<CheckCircle className="h-10 w-10 text-primary" />}
              title={t("home.feature.ai.title")}
              description={t("home.feature.ai.description")}
            />
            <FeatureCard
              icon={<Clock className="h-10 w-10 text-primary" />}
              title={t("home.feature.availability.title")}
              description={t("home.feature.availability.description")}
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full py-12 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {t("home.how_it_works.title")}
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                {t("home.how_it_works.subtitle")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="flex items-center justify-center rounded-full bg-primary w-8 h-8 text-white">1</div>
                  {t("home.how_it_works.step1.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>{t("home.how_it_works.step1.description")}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="flex items-center justify-center rounded-full bg-primary w-8 h-8 text-white">2</div>
                  {t("home.how_it_works.step2.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>{t("home.how_it_works.step2.description")}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="flex items-center justify-center rounded-full bg-primary w-8 h-8 text-white">3</div>
                  {t("home.how_it_works.step3.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>{t("home.how_it_works.step3.description")}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {t("home.testimonials.title")}
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                {t("home.testimonials.subtitle")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <TestimonialCard
              name="Aziza Karimova"
              role="Patient"
              content="I live in a remote village and getting to the city for medical help was always difficult. This platform has been a lifesaver for my family."
              rating={5}
            />
            <TestimonialCard
              name="Dr. Rustam Aliyev"
              role="Cardiologist"
              content="The platform allows me to help more patients, especially those who cannot travel to Tashkent. The technology is reliable and secure."
              rating={5}
            />
            <TestimonialCard
              name="Dilshod Rahimov"
              role="Patient"
              content="I got a quick consultation for my son's fever at midnight. The doctor was professional and the medication was delivered the next morning."
              rating={4}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary">
        <div className="container px-4 md:px-6 text-center">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                {t("home.cta.title")}
              </h2>
              <p className="mx-auto max-w-[700px] text-primary-foreground md:text-xl">{t("home.cta.subtitle")}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">{t("home.cta.signup")}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white hover:bg-white hover:text-primary"
                asChild
              >
                <Link href="/about">{t("home.cta.learn_more")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

