import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Smartphone, Palette, Zap, Shield, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Mobile App Development Services | iOS & Android Apps',
  description: 'Professional mobile app development services for iOS and Android. Native and cross-platform apps with stunning UI/UX, robust backend integration, and seamless performance.',
  keywords: ['mobile app development', 'iOS app development', 'Android app development', 'React Native development', 'Flutter development'],
  openGraph: {
    title: 'Mobile App Development - Zentriva Technologies',
    description: 'Native and cross-platform mobile app development services.',
    url: 'https://zentriva.com/services/mobile-app-development'
  }
}

export default function MobileAppPage() {
  const benefits = [
    { title: 'Native Performance', description: 'Fast, responsive apps optimized for iOS and Android platforms', icon: Zap },
    { title: 'Beautiful Design', description: 'Stunning UI/UX following platform-specific design guidelines', icon: Palette },
    { title: 'Secure & Reliable', description: 'Enterprise-grade security with encrypted data and secure API communication', icon: Shield },
    { title: 'Cross-Platform', description: 'Single codebase for iOS and Android using React Native or Flutter', icon: Smartphone }
  ]

  const offerings = [
    'iOS App Development (Swift, SwiftUI)',
    'Android App Development (Kotlin)',
    'React Native Cross-Platform Apps',
    'Flutter App Development',
    'Mobile Backend Development',
    'API Integration & Development',
    'Push Notifications',
    'In-App Purchases & Payments',
    'Offline Mode & Data Sync',
    'Maps & Location Services',
    'Social Media Integration',
    'App Store & Play Store Launch'
  ]

  const process = [
    { step: '01', title: 'Discovery & Planning', description: 'Define app features, target audience, platform strategy, and create detailed specifications.' },
    { step: '02', title: 'UI/UX Design', description: 'Create wireframes, interactive prototypes, and pixel-perfect designs following platform guidelines.' },
    { step: '03', title: 'Development', description: 'Build your mobile app with clean code, robust architecture, and seamless backend integration.' },
    { step: '04', title: 'Testing & QA', description: 'Comprehensive testing across devices, OS versions, and scenarios to ensure flawless experience.' },
    { step: '05', title: 'Launch & Support', description: 'App store submission, approval assistance, and ongoing updates and maintenance.' }
  ]

  const faqs = [
    {
      question: 'Should I build a native app or cross-platform app?',
      answer: 'Native apps (Swift/Kotlin) offer best performance and platform-specific features but cost more. Cross-platform (React Native/Flutter) reduces costs by 40% and speeds up development while maintaining good performance. We recommend cross-platform for MVPs and most business apps.'
    },
    {
      question: 'How much does mobile app development cost?',
      answer: 'Cost varies by complexity: Simple apps (3-5 screens) start at $15,000, medium complexity apps cost $30,000-$60,000, and complex apps with advanced features range $80,000-$200,000+. We provide detailed estimates after understanding your requirements.'
    },
    {
      question: 'How long does it take to develop a mobile app?',
      answer: 'Timeline depends on features and complexity. A simple MVP takes 2-3 months, medium complexity apps require 3-5 months, and complex apps need 6-9+ months. We deliver working versions every 2 weeks for your feedback.'
    },
    {
      question: 'Do you help with app store submission and approval?',
      answer: 'Yes! We handle the complete app store submission process including creating store listings, preparing screenshots, writing descriptions, managing certificates, and addressing any approval issues. We ensure your app meets all App Store and Play Store guidelines.'
    },
    {
      question: 'Can you integrate my app with a backend system?',
      answer: 'Absolutely! We specialize in building or integrating with backend APIs, whether you have an existing system or need us to build a new backend. We handle authentication, data sync, real-time updates, and all necessary integrations.'
    },
    {
      question: 'What happens after the app is launched?',
      answer: 'We provide ongoing support including bug fixes, OS updates compatibility, feature enhancements, performance monitoring, analytics review, and continuous improvements. Support packages are available monthly or annually based on your needs.'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/30530428/pexels-photo-30530428.jpeg')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Mobile App Development Services
            </h1>
            
            <p className="text-xl text-slate-300">
              Create stunning iOS and Android mobile applications that users love. Native performance, beautiful design, 
              and seamless functionality across all devices.
            </p>
            
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                Build Your Mobile App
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
            <h2 className="text-3xl font-bold mb-6">Professional Mobile App Development</h2>
            <p className="text-lg text-muted-foreground mb-4">
              In a mobile-first world, having a powerful mobile app is essential for business success. Zentriva delivers 
              world-class mobile app development services for iOS and Android platforms, helping businesses engage customers, 
              streamline operations, and unlock new revenue opportunities through mobile technology.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Our mobile development team has expertise in both native (Swift for iOS, Kotlin for Android) and cross-platform 
              frameworks (React Native, Flutter). We help you choose the right approach based on your budget, timeline, and 
              technical requirements. With over 200 successful app launches, we know what it takes to build mobile apps that 
              users love and App Store approves.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              From concept to app store launch and beyond, we handle everything: user research, UX/UI design, frontend and 
              backend development, API integration, testing across devices, app store optimization, submission, and post-launch 
              support. Our goal is to create mobile experiences that delight users and drive business results.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Mobile Development Advantages</h2>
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
            <h2 className="text-4xl font-bold mb-4">Our Mobile App Development Services</h2>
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
            <h2 className="text-4xl font-bold mb-4">Our Mobile App Development Process</h2>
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
            <h2 className="text-4xl md:text-5xl font-bold">Let's Build Your Mobile App</h2>
            <p className="text-xl text-blue-100">
              Schedule a free consultation to discuss your mobile app idea and receive expert guidance on the best approach.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 py-6">
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}