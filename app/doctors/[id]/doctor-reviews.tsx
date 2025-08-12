"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Star } from "lucide-react"

// Mock review data
const mockReviews = [
  {
    id: 1,
    patientName: "Aziza K.",
    rating: 5,
    date: "2023-12-15",
    comment:
      "Dr. Karimov was very thorough and took the time to explain everything to me. He answered all my questions and made me feel at ease. The treatment he prescribed worked perfectly.",
    communicationRating: 5,
    diagnosisRating: 5,
    treatmentRating: 5,
  },
  {
    id: 2,
    patientName: "Bobur M.",
    rating: 4,
    date: "2023-11-28",
    comment:
      "Good doctor with excellent knowledge. The only reason I'm not giving 5 stars is because I had to wait a bit longer than expected for my appointment. Otherwise, the consultation was great.",
    communicationRating: 4,
    diagnosisRating: 5,
    treatmentRating: 4,
  },
  {
    id: 3,
    patientName: "Dilnoza R.",
    rating: 5,
    date: "2023-11-10",
    comment:
      "I've been seeing Dr. Karimov for my heart condition for over a year now. He's always professional, caring, and up-to-date with the latest treatments. Highly recommend!",
    communicationRating: 5,
    diagnosisRating: 5,
    treatmentRating: 5,
  },
  {
    id: 4,
    patientName: "Farkhod T.",
    rating: 4,
    date: "2023-10-22",
    comment:
      "Dr. Karimov provided a clear explanation of my condition and treatment options. He was patient and answered all my questions thoroughly.",
    communicationRating: 5,
    diagnosisRating: 4,
    treatmentRating: 4,
  },
]

export default function DoctorReviews({ doctorId }: { doctorId: string }) {
  const [reviews, setReviews] = useState(mockReviews)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Calculate rating statistics
  const totalReviews = reviews.length
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / totalReviews

  const ratingCounts = [0, 0, 0, 0, 0]
  reviews.forEach((review) => {
    ratingCounts[review.rating - 1]++
  })

  const ratingPercentages = ratingCounts.map((count) => (count / totalReviews) * 100)

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="animate-pulse bg-gray-200 h-6 w-1/3 rounded"></CardTitle>
          <CardDescription className="animate-pulse bg-gray-200 h-4 w-1/2 rounded"></CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-40 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Patient Reviews</CardTitle>
        <CardDescription>Based on {totalReviews} verified patient reviews</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="flex flex-col items-center justify-center">
            <div className="text-5xl font-bold mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${star <= Math.round(averageRating) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">{totalReviews} reviews</div>
          </div>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2">
                <div className="w-12 text-sm">{rating} stars</div>
                <Progress value={ratingPercentages[rating - 1]} className="h-2 flex-1" />
                <div className="w-12 text-sm text-right">{ratingCounts[rating - 1]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b pb-6 last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-medium">{review.patientName}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(review.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${star <= review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>
              <p className="mb-4">{review.comment}</p>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground mb-1">Communication</div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${star <= review.communicationRating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Diagnosis</div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${star <= review.diagnosisRating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Treatment</div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${star <= review.treatmentRating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-6">
          Load More Reviews
        </Button>
      </CardContent>
    </Card>
  )
}

