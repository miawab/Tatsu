"use client"

import { useState } from "react"

const galleryItems = [
  { id: 1, category: "Gi", aspect: "aspect-[4/5]" },
  { id: 2, category: "Rashguard", aspect: "aspect-square" },
  { id: 3, category: "Shorts", aspect: "aspect-[4/5]" },
  { id: 4, category: "Belt", aspect: "aspect-square" },
  { id: 5, category: "Gi", aspect: "aspect-[4/5]" },
  { id: 6, category: "Patch", aspect: "aspect-square" },
  { id: 7, category: "Rashguard", aspect: "aspect-square" },
  { id: 8, category: "Gi", aspect: "aspect-[4/5]" },
]

export function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Work
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground">
            PORTFOLIO
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`relative ${item.aspect} bg-card border border-border rounded-lg overflow-hidden group cursor-pointer`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Placeholder Pattern */}
              <div className="absolute inset-0 bg-secondary">
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `linear-gradient(45deg, #f1ede3 25%, transparent 25%), 
                                      linear-gradient(-45deg, #f1ede3 25%, transparent 25%), 
                                      linear-gradient(45deg, transparent 75%, #f1ede3 75%), 
                                      linear-gradient(-45deg, transparent 75%, #f1ede3 75%)`,
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                  }}
                />
              </div>

              {/* Hover Overlay */}
              <div 
                className={`absolute inset-0 bg-accent/90 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredId === item.id ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="font-serif text-lg tracking-wide text-accent-foreground">
                  {item.category.toUpperCase()}
                </span>
              </div>

              {/* Category Label */}
              <div className="absolute bottom-3 left-3">
                <span className="text-xs tracking-wider uppercase text-muted-foreground bg-background/80 px-2 py-1 rounded">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            Contact us to see more examples of our custom work
          </p>
        </div>
      </div>
    </section>
  )
}
