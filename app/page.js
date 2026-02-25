'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowRight, CheckCircle2, Sparkles, Code2, Rocket, Users, Star, TrendingUp } from 'lucide-react'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('')

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (res.ok) {
        setNewsletterStatus('success')
        setEmail('')
      } else {
        setNewsletterStatus('error')
      }
    } catch (error) {
      setNewsletterStatus('error')
    }
  }

  const services = [
    {
      title: 'AI Development',
      description: 'Custom AI solutions powered by machine learning, NLP, and computer vision to transform your business processes.',
      icon: Sparkles,
      link: '/services/ai-development-company-in-india',
      image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b'
    },
    {
      title: 'Custom Software Development',
      description: 'End-to-end software development services tailored to your unique business requirements and scalability needs.',
      icon: Code2,
      link: '/services/custom-software-development',
      image: 'https://images.unsplash.com/photo-1576272531110-2a342fe22342'
    },
    {
      title: 'SaaS Development',
      description: 'Build scalable multi-tenant SaaS platforms with modern tech stack, secure infrastructure, and seamless user experience.',
      icon: Rocket,
      link: '/services/saas-development',
      image: 'https://images.unsplash.com/photo-1655393001768-d946c97d6fd1'
    },
    {
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications with stunning UI/UX and robust backend integration.',
      icon: Users,
      link: '/services/mobile-app-development',
      image: 'https://images.pexels.com/photos/30530428/pexels-photo-30530428.jpeg'
    }
  ]

  const whyChooseUs = [
    { title: 'Expert Team', description: '50+ experienced AI & software engineers', icon: Users },
    { title: 'Global Experience', description: 'Serving 200+ clients across 15 countries', icon: TrendingUp },
    { title: 'Fast Delivery', description: 'Agile methodology with 2-week sprints', icon: Rocket },
    { title: 'Quality Assurance', description: '99.9% uptime with rigorous testing', icon: CheckCircle2 }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechFlow SaaS',
      role: 'CEO',
      content: 'Zentriva transformed our vision into a scalable SaaS platform. Their AI expertise helped us automate 70% of our workflows.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      company: 'FinanceAI Corp',
      role: 'CTO',
      content: 'Outstanding AI development company. They delivered a complex machine learning solution on time and within budget.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      company: 'HealthTech India',
      role: 'Founder',
      content: 'Best software development company we have worked with. Professional, responsive, and truly understand startup needs.',
      rating: 5
    }
  ]

  const caseStudies = [
    {
      title: 'AI-Powered Customer Support Platform',
      client: 'Global SaaS Company',
      results: '60% reduction in support tickets',
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3'
    },
    {
      title: 'Enterprise Resource Planning System',
      client: 'Manufacturing Enterprise',
      results: '45% increase in operational efficiency',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b'
    },
    {
      title: 'E-commerce Mobile App',
      client: 'Retail Startup',
      results: '3x increase in mobile conversions',
      image: 'https://images.unsplash.com/photo-1576272531110-2a342fe22342'
    }
  ]

  const blogs = [
    {
      title: 'Top 10 AI Trends Transforming Software Development in 2025',
      excerpt: 'Discover how artificial intelligence is revolutionizing the software development landscape.',
      slug: 'ai-trends-2025',
      date: '2025-01-15',
      category: 'AI Insights'
    },
    {
      title: 'How to Choose the Right AI Development Company for Your Startup',
      excerpt: 'A comprehensive guide to selecting the perfect AI development partner.',
      slug: 'choose-ai-development-company',
      date: '2025-01-10',
      category: 'Business Guide'
    },
    {
      title: 'Building Scalable SaaS Applications: Best Practices',
      excerpt: 'Learn the architecture patterns and technologies for building enterprise-grade SaaS platforms.',
      slug: 'scalable-saas-best-practices',
      date: '2025-01-05',
      category: 'Development'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607799279861-4dd421887fb3')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        
        <div className="container relative z-10 px-4 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">Building Scalable AI & Software Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              AI Development Company in India Building the Future
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto">
              Transform your business with custom AI solutions, software development, and SaaS platforms. 
              Serving global clients with cutting-edge technology and innovation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6">
                  View Our Services
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center justify-center gap-8 text-sm text-slate-400 pt-8">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span>200+ Projects Delivered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span>50+ Expert Engineers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span>15+ Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground">Comprehensive software development services to scale your business</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <Link href={service.link} key={idx}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image 
                      src={service.image} 
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <service.icon className="w-10 h-10 text-blue-400" />
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-blue-600 font-semibold flex items-center group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Zentriva?</h2>
            <p className="text-xl text-muted-foreground">Your trusted partner for AI and software innovation</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => (
              <Card key={idx} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription className="text-base">{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-muted-foreground">Real results for real businesses</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, idx) => (
              <Card key={idx} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <Image 
                    src={study.image} 
                    alt={study.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-xl mb-2">{study.title}</h3>
                    <p className="text-sm text-slate-300">{study.client}</p>
                  </div>
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <TrendingUp className="w-5 h-5" />
                    {study.results}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/case-studies">
              <Button size="lg" variant="outline">
                View All Case Studies
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground">Trusted by startups and enterprises worldwide</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-base italic">"{testimonial.content}"</CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Insights</h2>
            <p className="text-xl text-muted-foreground">Stay updated with AI and software development trends</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((blog, idx) => (
              <Link href={`/blog/${blog.slug}`} key={idx}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <CardHeader>
                    <div className="text-sm text-blue-600 font-semibold mb-2">{blog.category}</div>
                    <CardTitle className="text-xl line-clamp-2">{blog.title}</CardTitle>
                    <CardDescription className="line-clamp-3">{blog.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/blog">
              <Button size="lg" variant="outline">
                Read All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Build Something Amazing?</h2>
            <p className="text-xl text-blue-100">Get expert AI and software development insights delivered to your inbox</p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/60 text-base py-6"
              />
              <Button type="submit" size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8">
                Subscribe
              </Button>
            </form>
            
            {newsletterStatus === 'success' && (
              <p className="text-green-300">✓ Successfully subscribed!</p>
            )}
            {newsletterStatus === 'error' && (
              <p className="text-red-300">Something went wrong. Please try again.</p>
            )}
            
            <div className="pt-8">
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Schedule a Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}