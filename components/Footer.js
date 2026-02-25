import Link from 'next/link'
import Image from 'next/image'
import { Mail, Linkedin, Twitter, MapPin } from 'lucide-react'

export default function Footer() {
  const services = [
    { name: 'AI Development', href: '/services/ai-development-company-in-india' },
    { name: 'Custom Software', href: '/services/custom-software-development' },
    { name: 'SaaS Development', href: '/services/saas-development' },
    { name: 'Mobile App Development', href: '/services/mobile-app-development' }
  ]

  const company = [
    { name: 'About Us', href: '/about' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ]

  const legal = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms' }
  ]

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative w-10 h-10">
                <Image 
                  src="https://customer-assets.emergentagent.com/job_8840584f-c3b7-4149-8358-01b38a183d21/artifacts/6f7if1zg_ChatGPT%20Image%20Feb%2024%2C%202026%2C%2006_50_07%20PM%20%281%29.png"
                  alt="Zentriva Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-bold">Zentriva</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              Leading AI development company in India building scalable software solutions for global clients. Transform your business with cutting-edge technology.
            </p>
            <div className="flex items-center gap-2 text-slate-400 mb-3">
              <MapPin className="w-5 h-5" />
              <span>India (Serving Global Clients)</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="w-5 h-5" />
              <a href="mailto:hello@zentriva.com" className="hover:text-blue-400 transition-colors">
                hello@zentriva.com
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="font-bold text-lg mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="https://linkedin.com/company/zentriva" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://twitter.com/zentriva" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} Zentriva Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}