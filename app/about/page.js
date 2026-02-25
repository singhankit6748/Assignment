import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Target, Users, Award, TrendingUp, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'About Us - Leading AI Development Company in India',
  description: 'Learn about Zentriva Technologies, a premier AI development company in India with 50+ expert engineers delivering custom software solutions to global clients.',
  openGraph: {
    title: 'About Zentriva - AI Development Company in India',
    description: 'Learn about our team, mission, and expertise in AI and software development.',
    url: 'https://zentriva.com/about'
  }
}

export default function AboutPage() {
  const stats = [
    { label: 'Projects Delivered', value: '200+', icon: Award },
    { label: 'Expert Engineers', value: '50+', icon: Users },
    { label: 'Countries Served', value: '15+', icon: TrendingUp },
    { label: 'Client Satisfaction', value: '99%', icon: Target }
  ]

  const values = [
    {
      title: 'Innovation First',
      description: 'We stay ahead of the curve by continuously exploring and implementing the latest AI and software development technologies.'
    },
    {
      title: 'Client Success',
      description: 'Your success is our success. We are committed to delivering solutions that drive measurable business results.'
    },
    {
      title: 'Quality Excellence',
      description: 'We maintain the highest standards of code quality, security, and performance in every project we deliver.'
    },
    {
      title: 'Transparent Communication',
      description: 'Clear, honest communication throughout the project lifecycle with regular updates and collaborative approach.'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold">About Zentriva Technologies</h1>
            <p className="text-xl text-slate-300">
              We are a leading AI development company in India, empowering businesses worldwide with innovative 
              software solutions, machine learning capabilities, and scalable SaaS platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <Card key={idx} className="text-center">
                <CardContent className="pt-8">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                Founded with a vision to democratize AI and software innovation, Zentriva Technologies has grown into 
                a trusted partner for startups, SaaS founders, and enterprises across the globe. Based in India and serving 
                international clients, we bring world-class expertise at competitive pricing.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our team of 50+ experienced engineers specializes in artificial intelligence, machine learning, custom software 
                development, and SaaS platform creation. We have successfully delivered 200+ projects across industries including 
                healthcare, fintech, e-commerce, education, and logistics.
              </p>
              <p className="text-lg text-muted-foreground">
                At Zentriva, we don't just write code – we partner with you to understand your business goals, design scalable 
                architectures, and deliver solutions that drive real business impact. Our agile approach ensures rapid delivery 
                without compromising on quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">The principles that guide everything we do</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-base">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Our Expert Team</h2>
            <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
              <Image 
                src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b"
                alt="Zentriva Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <p className="text-center text-xl text-muted-foreground max-w-3xl mx-auto">
              Our diverse team of software architects, AI engineers, full-stack developers, and UX designers 
              work collaboratively to bring your vision to life. With expertise across multiple domains and technologies, 
              we are equipped to handle projects of any scale and complexity.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Work Together?</h2>
            <p className="text-xl text-blue-100">
              Let's discuss how Zentriva can help accelerate your business with AI and software innovation.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 py-6">
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}