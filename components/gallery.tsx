"use client"

import { useState } from "react"

export function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const images = [
    { before: "/raw-product-photo.png", after: "/product-photo-after-professional-editing.jpg" },
    { before: "/real-estate-photo-before-editing.jpg", after: "/real-estate-photo-after-professional-editing.jpg" },
    { before: "/portrait-photo-before-editing.jpg", after: "/portrait-photo-after-professional-editing.jpg" },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F0F0F] mb-4">Antes & Depois</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Veja a transformação que uma edição profissional pode fazer
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={image.before || "/placeholder.svg"}
                alt="Antes"
                className={`w-full h-80 object-cover transition-opacity duration-500 ${
                  hoveredIndex === index ? "opacity-0" : "opacity-100"
                }`}
              />
              <img
                src={image.after || "/placeholder.svg"}
                alt="Depois"
                className="absolute inset-0 w-full h-80 object-cover transition-opacity duration-500"
                style={{ opacity: hoveredIndex === index ? 1 : 0 }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                <span className="bg-[#0F0F0F]/80 text-white px-3 py-1 rounded-full text-sm">Antes</span>
                <span className="bg-[#FFD633] text-[#0F0F0F] px-3 py-1 rounded-full text-sm font-semibold">Depois</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
