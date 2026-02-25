import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Code2, Layers, Database, Cloud, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Custom Software Development Company | Bespoke Solutions',
  description: 'Expert custom software development company delivering tailored enterprise solutions, web applications, and system integrations. Scalable, secure, and high-performance software built for your business.',
  keywords: ['custom software development company', 'bespoke software development', 'enterprise software solutions', 'custom application development'],
  openGraph: {
    title: 'Custom Software Development - Zentriva Technologies',
    description: 'Bespoke software solutions tailored to your business needs.',
    url: 'https://zentriva.com/services/custom-software-development'
  }
}

export default function CustomSoftwarePage() {
  const benefits = [
    { title: 'Tailored Solutions', description: 'Software designed specifically for your unique business processes and requirements', icon: Code2 },
    { title: 'Scalable Architecture', description: 'Built to grow with your business, handling increased load and new features seamlessly', icon: Layers },
    { title: 'Secure & Reliable', description: 'Enterprise-grade security, data protection, and 99.9% uptime guarantee', icon: Database },
    { title: 'Cloud-Native', description: 'Modern cloud infrastructure for flexibility, cost optimization, and global reach', icon: Cloud }
  ]

  const offerings = [
    'Enterprise Web Applications',
    'Business Process Automation',
    'Custom CRM & ERP Systems',
    'Data Management Platforms',
    'API Development & Integration',
    'Legacy System Modernization',
    'E-commerce Platforms',
    'Content Management Systems',
    'Workflow Automation Tools',
    'Real-time Data Processing',
    'Third-party Integrations',
    'Microservices Architecture'
  ]

  const process = [
    { step: '01', title: 'Requirements Gathering', description: 'Deep dive into your business processes, pain points, and goals to define clear requirements.' },
    { step: '02', title: 'Design & Architecture', description: 'Create technical architecture, database design, and user interface mockups for your approval.' },
    { step: '03', title: 'Agile Development', description: 'Build your software in 2-week sprints with regular demos and feedback loops.' },
    { step: '04', title: 'Quality Assurance', description: 'Rigorous testing including unit tests, integration tests, and user acceptance testing.' },
    { step: '05', title: 'Deployment & Support', description: 'Smooth production deployment with ongoing maintenance, updates, and technical support.' }
  ]

  const faqs = [
    {
      question: 'What makes Zentriva a reliable custom software development company?',
      answer: 'Zentriva has delivered 200+ custom software projects with 99% client satisfaction. We follow industry best practices, use modern tech stacks, maintain transparent communication, and provide long-term support. Our team includes senior architects with 10+ years of experience.'
    },
    {
      question: 'How much does custom software development cost?',
      answer: 'Cost varies based on project complexity, features, and timeline. A simple web application may start at $10,000, while enterprise systems can range from $50,000-$500,000+. We provide detailed estimates after understanding your requirements in a free consultation.'
    },
    {
      question: 'What technologies do you use for custom software development?',
      answer: 'We use modern, battle-tested technologies including React, Next.js, Node.js, Python, Django, PostgreSQL, MongoDB, AWS, Azure, Docker, Kubernetes, and more. Technology choices are made based on your specific requirements.'
    },
    {
      question: 'Do you provide post-launch support and maintenance?',
      answer: 'Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance monitoring, feature enhancements, and technical support. Support terms are flexible based on your needs.'
    },
    {
      question: 'How long does it take to develop custom software?',
      answer: 'Timeline depends on project scope. A simple application takes 2-3 months, medium complexity projects take 4-6 months, and large enterprise systems may require 6-12+ months. We provide detailed timelines during the planning phase.'
    },
    {
      question: 'Can you integrate with our existing systems?',
      answer: 'Absolutely! We specialize in system integration, API development, and ensuring seamless data flow between your new custom software and existing tools like CRMs, ERPs, payment gateways, and third-party services.'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576272531110-2a342fe22342')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Custom Software Development Company
            </h1>
            
            <p className="text-xl text-slate-300">
              Transform your business with bespoke software solutions designed specifically for your unique requirements. 
              We build scalable, secure, and high-performance applications that drive efficiency and growth.
            </p>
            
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                Start Your Project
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
            <h2 className="text-3xl font-bold mb-6">Why Custom Software Development?</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Off-the-shelf software can only take your business so far. When you have unique processes, specific integrations, 
              or competitive advantages to protect, custom software development is the answer. As a trusted custom software 
              development company, Zentriva builds solutions that fit your business like a glove.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Our custom software development services encompass the entire software lifecycle—from initial consultation and 
              requirements analysis to design, development, testing, deployment, and ongoing support. We work with startups 
              needing MVPs, mid-sized companies requiring business automation, and enterprises demanding complex system integrations.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              With experience across industries and technologies, we deliver software that not only meets your current needs 
              but is architected to evolve with your business. Our agile approach ensures you see working software within weeks, 
              not months, with continuous feedback and refinement throughout the development process.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Benefits of Custom Software</h2>
            <p className="text-xl text-muted-foreground">Why businesses invest in custom development</p>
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

      {/* What We Offer */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Custom Software Development Services</h2>
            <p className="text-xl text-muted-foreground">Comprehensive solutions for every business need</p>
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

      {/* Process */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Development Process</h2>
            <p className="text-xl text-muted-foreground">Proven methodology for successful software delivery</p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {process.map((item, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="text-5xl font-bold text-blue-600/20">{item.step}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                      <p className="text-lg text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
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
            <h2 className="text-4xl md:text-5xl font-bold">Let's Build Your Custom Software</h2>
            <p className="text-xl text-blue-100">
              Schedule a free consultation to discuss your requirements and receive a detailed proposal with timeline and pricing.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 py-6">
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}