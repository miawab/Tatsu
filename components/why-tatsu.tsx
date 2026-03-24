import { Palette, TrendingDown, Clock, Sparkles, Globe } from "lucide-react"

const features = [
  {
    title: "Fully Custom",
    description: "100% custom designs with no templates. Your brand, your way.",
    icon: Palette,
  },
  {
    title: "Low MOQ",
    description: "Minimum order quantities as low as 10 units per style.",
    icon: TrendingDown,
  },
  {
    title: "Fast Turnaround",
    description: "Production times starting at 4-6 weeks for most products.",
    icon: Clock,
  },
  {
    title: "Premium Materials",
    description: "Top-quality fabrics and construction built to last.",
    icon: Sparkles,
  },
  {
    title: "Worldwide Shipping",
    description: "Direct shipping to any location around the globe.",
    icon: Globe,
  },
]

export function WhyTatsu() {
  return (
    <section id="why-tatsu" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Difference
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground">
            WHY TATSU
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="text-center group"
              >
                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent/5 transition-all duration-300">
                    <Icon className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-serif text-lg tracking-wide text-foreground mb-2">
                  {feature.title.toUpperCase()}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
