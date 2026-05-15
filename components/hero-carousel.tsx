"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

type HeroSlide = {
  src: string
  alt: string
}

type HeroCarouselProps = {
  slides: HeroSlide[]
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) {
      return
    }

    const intervalId = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 4500)

    return () => window.clearInterval(intervalId)
  }, [slides.length])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  return (
    <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={index === 0}
          className={`object-cover transition-opacity duration-700 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-foreground/20" />

      <button
        type="button"
        onClick={goToPrevious}
        aria-label="Previous image"
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full border border-primary-foreground/40 bg-background/15 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-background/25"
      >
        &#8249;
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next image"
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full border border-primary-foreground/40 bg-background/15 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-background/25"
      >
        &#8250;
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to image ${index + 1}`}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === currentIndex
                ? "w-8 bg-primary-foreground"
                : "w-4 bg-primary-foreground/45"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
