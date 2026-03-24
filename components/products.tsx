"use client"

import { useState } from "react"
import { 
  Shirt, 
  Award, 
  Puzzle, 
  Briefcase,
  Layers,
  Dumbbell,
  Scissors,
  CircleDot
} from "lucide-react"

const products = [
  {
    name: "BJJ Gi",
    description: "Competition-grade gis with custom weaves, colors, and embroidery",
    icon: Shirt,
  },
  {
    name: "Rashguards",
    description: "Full sublimation printing with compression fit options",
    icon: Layers,
  },
  {
    name: "BJJ Belts",
    description: "Durable belts with custom colors, stripes, and embroidered logos",
    icon: Award,
  },
  {
    name: "Tank Tops",
    description: "Lightweight training tanks with full customization options",
    icon: CircleDot,
  },
  {
    name: "Training Shirts",
    description: "Moisture-wicking performance shirts with custom designs",
    icon: Dumbbell,
  },
  {
    name: "Grappling Shorts",
    description: "No-gi shorts with reinforced stitching and custom prints",
    icon: Scissors,
  },
  {
    name: "Gi Bags",
    description: "Premium gear bags with custom prints and durable materials",
    icon: Briefcase,
  },
  {
    name: "Custom Patches",
    description: "Woven and embroidered patches in any shape, size, or design",
    icon: Puzzle,
  },
]

export function Products() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="products" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Products
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground">
            WHAT WE MAKE
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <div
                key={product.name}
                className="group relative bg-card border border-border rounded-lg p-6 transition-all duration-300 hover:border-foreground/30 hover:bg-card/80"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-300">
                    <Icon 
                      className={`w-6 h-6 transition-colors duration-300 ${
                        hoveredIndex === index ? 'text-accent' : 'text-muted-foreground'
                      }`} 
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl tracking-wide text-foreground mb-2">
                  {product.name.toUpperCase()}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Hover Line */}
                <div 
                  className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-300 ${
                    hoveredIndex === index ? 'w-full' : 'w-0'
                  }`} 
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
