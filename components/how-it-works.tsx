import { FileText, Package, Factory, Truck } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Submit Your Design",
    description: "Share your artwork, logos, and specifications. We'll help refine your vision into a production-ready design.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Sampling",
    description: "Receive a physical sample to review quality, fit, and design accuracy before committing to production.",
    icon: Package,
  },
  {
    number: "03",
    title: "Production",
    description: "Your order goes into full production with strict quality control at every step of manufacturing.",
    icon: Factory,
  },
  {
    number: "04",
    title: "Delivery",
    description: "Finished products are carefully packaged and shipped directly to your door, worldwide.",
    icon: Truck,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Process
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground">
            HOW IT WORKS
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line Through Icon Centers (Desktop) */}
          <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-foreground/25 z-0" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="relative">
                  {/* Step Card */}
                  <div className="text-center">
                    {/* Number & Icon */}
                    <div className="flex flex-col items-center mb-6">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center mb-4 relative z-10">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <span className="font-serif text-5xl text-foreground/10">
                        {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="font-serif text-xl tracking-wide text-foreground mb-3">
                      {step.title.toUpperCase()}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
