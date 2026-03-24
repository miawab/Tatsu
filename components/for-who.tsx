import { Building2, Trophy, ShoppingBag, Users } from "lucide-react"

const audiences = [
  {
    title: "BJJ Academies",
    description: "Custom gis and gear featuring your academy's branding and colors.",
    icon: Building2,
  },
  {
    title: "Competition Teams",
    description: "Uniform team gear for tournaments and competitions worldwide.",
    icon: Trophy,
  },
  {
    title: "Clothing Brands",
    description: "Private label manufacturing for your BJJ apparel line.",
    icon: ShoppingBag,
  },
  {
    title: "Gym Owners",
    description: "Branded merchandise to build community and generate revenue.",
    icon: Users,
  },
]

export function ForWho() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Who We Serve
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground mb-6">
              BUILT FOR<br />YOUR TEAM
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Whether you&apos;re running an academy, launching a brand, or outfitting a competition team, 
              Tatsu Manufacturing delivers premium custom gear tailored to your exact specifications.
            </p>
          </div>

          {/* Right Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {audiences.map((audience) => {
              const Icon = audience.icon
              return (
                <div
                  key={audience.title}
                  className="group p-6 bg-card border border-border rounded-lg hover:border-foreground/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-lg tracking-wide text-foreground mb-2">
                    {audience.title.toUpperCase()}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
