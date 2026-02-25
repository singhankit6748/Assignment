import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Code2, Rocket, Smartphone, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Our Services - AI Development, Custom Software & SaaS Solutions',
  description: 'Comprehensive software development services including AI development, custom software, SaaS platforms, and mobile app development. Expert solutions for startups and enterprises.',
  openGraph: {
    title: 'Services - Zentriva Technologies',
    description: 'Comprehensive AI and software development services for your business.',
    url: 'https://zentriva.com/services'
  }
}

export default function ServicesPage() {
  const services = [
    {
      title: 'AI Development Company in India',
      description: 'Transform your business with custom artificial intelligence and machine learning solutions. From predictive analytics to natural language processing, we build AI systems that deliver real business value.',
      icon: Sparkles,
      link: '/services/ai-development-company-in-india',
      image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b',
      features: ['Machine Learning Models', 'NLP & Chatbots', 'Computer Vision', 'Predictive Analytics', 'AI Integration']
    },
    {
      title: 'Custom Software Development',
      description: 'Bespoke software solutions designed specifically for your business needs. We create scalable, secure, and high-performance applications that grow with your business.',
      icon: Code2,
      link: '/services/custom-software-development',
      image: 'https://images.unsplash.com/photo-1576272531110-2a342fe22342',
      features: ['Web Applications', 'Enterprise Software', 'API Development', 'System Integration', 'Legacy Modernization']
    },
    {
      title: 'SaaS Development',
      description: 'Build multi-tenant SaaS platforms with modern architecture, subscription management, and seamless user experience. From MVP to enterprise scale.',
      icon: Rocket,
      link: '/services/saas-development',
      image: 'https://images.unsplash.com/photo-1655393001768-d946c97d6fd1',
      features: ['Multi-tenant Architecture', 'Subscription Management', 'Analytics Dashboard', 'API Marketplace', 'Infrastructure Setup']
    },
    {
      title: 'Mobile App Development',
      description: 'Native iOS, Android, and cross-platform mobile applications with stunning UI/UX, robust backend, and seamless performance across all devices.',
      icon: Smartphone,
      link: '/services/mobile-app-development',
      image: 'https://images.pexels.com/photos/30530428/pexels-photo-30530428.jpeg',
      features: ['iOS & Android Apps', 'React Native', 'Flutter Development', 'Mobile Backend', 'App Store Launch']
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold">Our Services</h1>
            <p className="text-xl text-slate-300">
              Comprehensive AI and software development services to transform your business and accelerate growth.
              From startups to enterprises, we deliver scalable solutions that drive results.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="space-y-20">
            {services.map((service, idx) => (
              <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                <div className="flex-1">
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                    <Image 
                      src={service.image} 
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                </div>
                
                <div className="flex-1 space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/20">
                    <service.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold">{service.title}</h2>
                  <p className="text-lg text-muted-foreground">{service.description}</p>
                  
                  <div className="space-y-2">
                    <p className="font-semibold">Key Capabilities:</p>
                    <ul className="grid grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link href={service.link}>
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white border-0">
            <CardContent className="py-16 text-center">
              <h2 className="text-4xl font-bold mb-4">Not Sure Which Service You Need?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Schedule a free consultation with our experts to discuss your project requirements and get personalized recommendations.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8">
                  Talk to Our Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}