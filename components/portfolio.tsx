"use client"

import type React from "react"

import { useState } from "react"

export function Portfolio() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [activeImage, setActiveImage] = useState(0)

  const portfolioImages = [
    {
      before: "/luxury-product-photography-before-editing.jpg",
      after: "/luxury-product-photography-after-professional-edit.jpg",
      title: "Fotografia de Produto",
    },
    {
      before: "/interior-design-photo-before-editing.jpg",
      after: "/interior-design-photo-after-professional-editing.jpg",
      title: "Design de Interiores",
    },
    {
      before: "/raw-fashion-photo.png",
      after: "/fashion-photography-after-professional-editing.jpg",
      title: "Fotografia de Moda",
    },
  ]

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  return (
    <section id="portfolio" className="py-20 bg-[#0F0F0F]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Portfólio</h2>
          <p className="text-gray-400 text-lg">Antes e depois interativo — arraste para comparar</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="relative overflow-hidden rounded-2xl shadow-2xl cursor-ew-resize"
            onMouseMove={handleMouseMove}
          >
            {/* After Image */}
            <img
              src={portfolioImages[activeImage].after || "/placeholder.svg"}
              alt="Depois"
              className="w-full h-[500px] object-cover"
            />

            {/* Before Image with Clip */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={portfolioImages[activeImage].before || "/placeholder.svg"}
                alt="Antes"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Slider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#FFD633] cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#FFD633] rounded-full flex items-center justify-center shadow-lg">
                <div className="flex gap-1">
                  <div className="w-0.5 h-4 bg-[#0F0F0F]" />
                  <div className="w-0.5 h-4 bg-[#0F0F0F]" />
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-[#0F0F0F]/80 text-white px-3 py-1 rounded-full text-sm">Antes</div>
            <div className="absolute top-4 right-4 bg-[#FFD633] text-[#0F0F0F] px-3 py-1 rounded-full text-sm font-semibold">
              Depois
            </div>
          </div>

          {/* Image Selector */}
          <div className="flex gap-4 mt-8 justify-center">
            {portfolioImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`px-6 py-3 rounded-full transition-all ${
                  activeImage === index
                    ? "bg-[#FFD633] text-[#0F0F0F] font-semibold"
                    : "bg-[#1A1A1A] text-gray-400 hover:text-white"
                }`}
              >
                {image.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
