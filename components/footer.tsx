import { Instagram } from "lucide-react"

const footerLinks = {
  products: [
    { label: "BJJ Gi", href: "#products" },
    { label: "Rashguards", href: "#products" },
    { label: "Belts & Patches", href: "#products" },
    { label: "Training Gear", href: "#products" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Portfolio", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
}

const socialLinks = [
  { label: "Instagram", icon: Instagram, href: "https://instagram.com/tatsu.mfg" },
]

export function Footer() {
  return (
    <footer className="bg-[#0e1720] border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="font-serif text-3xl tracking-wider text-foreground">
              TATSU
            </span>
            <p className="mt-4 text-muted-foreground text-sm leading-relaxed max-w-md">
              Premium custom BJJ manufacturing for brands, academies, and teams worldwide. 
              Built for the mats. Made for your brand.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-2 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-foreground/50 hover:bg-foreground/5 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </a>
                )
              })}
              <a
                href="https://instagram.com/tatsu.mfg"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                @tatsu.mfg
              </a>
            </div>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="font-serif text-sm tracking-wider text-foreground mb-4">
              PRODUCTS
            </h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-serif text-sm tracking-wider text-foreground mb-4">
              COMPANY
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Tatsu Manufacturing. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
