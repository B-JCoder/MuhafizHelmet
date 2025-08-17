import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-black rounded-full"></div>
              </div>
              <span className="font-bold text-xl">HELMET</span>
            </div>
            <p className="text-white/60 text-sm">
              Premium motorcycle helmets for safety and style. Order directly through WhatsApp.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/categories" className="block text-white/60 hover:text-white text-sm transition-colors">
                Categories
              </Link>
              <Link href="/products" className="block text-white/60 hover:text-white text-sm transition-colors">
                All Products
              </Link>
              <Link href="/about" className="block text-white/60 hover:text-white text-sm transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="block text-white/60 hover:text-white text-sm transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Categories</h3>
            <div className="space-y-2">
              <Link
                href="/categories/full-face"
                className="block text-white/60 hover:text-white text-sm transition-colors"
              >
                Full Face
              </Link>
              <Link
                href="/categories/open-face"
                className="block text-white/60 hover:text-white text-sm transition-colors"
              >
                Open Face
              </Link>
              <Link
                href="/categories/modular"
                className="block text-white/60 hover:text-white text-sm transition-colors"
              >
                Modular
              </Link>
              <Link
                href="/categories/off-road"
                className="block text-white/60 hover:text-white text-sm transition-colors"
              >
                Off-Road
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Contact & Hours</h3>
            <div className="space-y-2 text-sm text-white/60">
              <p>WhatsApp: {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}</p>
              <p className="font-medium text-white/80">Fareed Square</p>
              <p>Shop # 20/21, Block 14</p>
              <p>FB Area Waterpump, Karachi</p>
              <p className="pt-2 font-medium text-white/80">Hours:</p>
              <p>Mon-Thu, Sat-Sun: 10am-10pm</p>
              <p>Friday: 10am-8pm</p>
              <p className="pt-1 text-white/80">Serving Federal B Area</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/60 text-sm">
          <p>&copy; 2024 Helmet Store - Fareed Square, Karachi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
