import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Rocket, Users, CreditCard, BarChart3, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'SaaS Development Company | Build Scalable SaaS Platforms',
  description: 'Expert SaaS development company specializing in multi-tenant platforms, subscription management, and scalable cloud infrastructure. Transform your idea into a profitable SaaS business.',
  keywords: ['SaaS development company', 'SaaS platform development', 'multi-tenant SaaS', 'subscription software development'],
  openGraph: {
    title: 'SaaS Development Services - Zentriva Technologies',
    description: 'Build scalable multi-tenant SaaS platforms with expert development team.',
    url: 'https://zentriva.com/services/saas-development'
  }
}

export default function SaaSPage() {
  const benefits = [
    { title: 'Multi-tenant Architecture', description: 'Efficient resource sharing with complete data isolation for each customer', icon: Users },
    { title: 'Subscription Management', description: 'Flexible billing, payment processing, and subscription lifecycle management', icon: CreditCard },
    { title: 'Analytics & Insights', description: 'Built-in analytics dashboards for tracking usage, revenue, and customer behavior', icon: BarChart3 },
    { title: 'Rapid Scaling', description: 'Cloud-native architecture that scales automatically with your customer growth', icon: Rocket }
  ]

  const offerings = [
    'MVP Development (4-8 weeks)',
    'Multi-tenant Architecture Design',
    'User Authentication & Authorization',
    'Subscription & Billing Integration',
    'Admin Dashboard & Analytics',
    'API Development & Documentation',
    'Third-party Integrations',
    'Payment Gateway Integration',
    'Email & Notification Systems',
    'Data Security & Compliance',
    'Performance Optimization',
    'DevOps & Infrastructure Setup'
  ]

  const techStack = [
    { category: 'Frontend', techs: 'React, Next.js, Vue.js, TypeScript, Tailwind CSS' },
    { category: 'Backend', techs: 'Node.js, Python, Django, FastAPI, GraphQL' },
    { category: 'Database', techs: 'PostgreSQL, MongoDB, Redis, Elasticsearch' },
    { category: 'Infrastructure', techs: 'AWS, Google Cloud, Docker, Kubernetes, Vercel' },
    { category: 'Integrations', techs: 'Stripe, Razorpay, SendGrid, Twilio, Auth0' }
  ]

  const faqs = [
    {
      question: 'What is the typical timeline to build a SaaS platform?',
      answer: 'An MVP with core features typically takes 8-12 weeks. A full-featured SaaS platform with advanced capabilities requires 4-6 months. We follow agile methodology with working features delivered every 2 weeks, so you can start testing early.'
    },
    {
      question: 'Do you handle SaaS infrastructure and deployment?',
      answer: 'Yes, we provide end-to-end SaaS development including cloud infrastructure setup, CI/CD pipelines, monitoring, auto-scaling, backup systems, and security configurations. We typically use AWS or Google Cloud for hosting.'
    },
    {
      question: 'Can you integrate payment and subscription management?',
      answer: 'Absolutely! We integrate popular payment gateways like Stripe and Razorpay with subscription management, tiered pricing, usage-based billing, trial periods, and automated invoicing. All compliant with financial regulations.'
    },
    {
      question: 'How do you ensure data security in multi-tenant SaaS?',
      answer: 'We implement row-level security, data encryption at rest and in transit, regular security audits, compliance with GDPR/HIPAA, role-based access control, and comprehensive logging. Each tenant\'s data is completely isolated.'
    },
    {
      question: 'What is included in your SaaS development service?',
      answer: 'Complete package including architecture design, frontend/backend development, database setup, third-party integrations, admin panel, analytics, payment integration, infrastructure setup, testing, deployment, and 3 months of post-launch support.'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1655393001768-d946c97d6fd1')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              SaaS Development Company
            </h1>
            
            <p className="text-xl text-slate-300">
              Build a profitable SaaS business with our expert development team. From MVP to enterprise-scale platforms, 
              we create multi-tenant SaaS applications with modern architecture, seamless user experience, and powerful features.
            </p>
            
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                Launch Your SaaS
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2 className="text-3xl font-bold mb-6">Expert SaaS Development Services</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Building a successful SaaS platform requires more than just coding skills—it demands expertise in multi-tenant 
              architecture, scalable infrastructure, subscription billing, security, and user experience. As a specialized 
              SaaS development company, Zentriva has helped numerous founders and businesses launch and scale their SaaS products.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              We understand the unique challenges of SaaS development: ensuring data isolation between tenants, implementing 
              complex billing logic, building intuitive admin dashboards, optimizing for performance at scale, and managing 
              continuous deployments. Our team has successfully delivered SaaS platforms serving millions of users worldwide.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Whether you're a startup founder with a SaaS idea, an agency building products for clients, or an enterprise 
              launching internal SaaS tools, we provide the technical expertise and development resources to bring your vision 
              to market quickly and efficiently. Our SaaS development process focuses on rapid MVP delivery, iterative improvements 
              based on user feedback, and building a foundation that scales.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our SaaS Development Services</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <Card key={idx} className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">What's Included in Our SaaS Development</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {offerings.map((offering, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <span className="text-base font-medium">{offering}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Modern SaaS Technology Stack</h2>
            <p className="text-xl text-muted-foreground">We use proven, scalable technologies</p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {techStack.map((tech, idx) => (
              <Card key={idx}>
                <CardContent className="p-6 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="font-bold text-lg text-blue-600 md:w-40">{tech.category}</div>
                  <div className="text-muted-foreground flex-1">{tech.techs}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-left text-lg font-semibold hover:text-blue-600">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Launch Your SaaS Platform?</h2>
            <p className="text-xl text-blue-100">
              Get a detailed proposal with architecture design, feature breakdown, timeline, and transparent pricing.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 py-6">
                Start Your SaaS Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}