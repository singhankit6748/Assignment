import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, Users, DollarSign } from 'lucide-react'

export const metadata = {
  title: 'Case Studies - Success Stories | Zentriva Technologies',
  description: 'Explore our portfolio of successful AI and software development projects. Real results for real businesses across industries.',
  openGraph: {
    title: 'Case Studies - Zentriva Technologies',
    url: 'https://zentriva.com/case-studies'
  }
}

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: 'AI-Powered Customer Support Platform',
      client: 'Global SaaS Company (USA)',
      industry: 'SaaS / Customer Service',
      challenge: 'Customer support team was overwhelmed with 10,000+ monthly tickets, leading to slow response times and customer dissatisfaction.',
      solution: 'Developed an AI-powered support platform using NLP for automated ticket classification, sentiment analysis, and intelligent routing. Implemented chatbot for common queries and knowledge base search.',
      results: [
        { metric: '60%', label: 'Reduction in Support Tickets', icon: TrendingUp },
        { metric: '85%', label: 'Customer Satisfaction Score', icon: Users },
        { metric: '$200K', label: 'Annual Cost Savings', icon: DollarSign }
      ],
      technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3',
      duration: '4 months'
    },
    {
      title: 'Enterprise Resource Planning System',
      client: 'Manufacturing Company (India)',
      industry: 'Manufacturing / Supply Chain',
      challenge: 'Legacy ERP system causing inefficiencies, no real-time visibility into inventory, production delays, and manual data entry errors.',
      solution: 'Built modern cloud-based ERP system with real-time inventory tracking, automated procurement, production scheduling, and integrated financial management with custom dashboards.',
      results: [
        { metric: '45%', label: 'Operational Efficiency Gain', icon: TrendingUp },
        { metric: '99.9%', label: 'System Uptime', icon: Users },
        { metric: '30%', label: 'Cost Reduction', icon: DollarSign }
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
      duration: '6 months'
    },
    {
      title: 'E-commerce Mobile App',
      client: 'Retail Startup (UK)',
      industry: 'E-commerce / Retail',
      challenge: 'Website traffic was 70% mobile but conversions were low. Needed a fast, intuitive mobile shopping experience to compete with major retailers.',
      solution: 'Developed React Native mobile app for iOS and Android with personalized recommendations, one-tap checkout, AR product preview, and seamless payment integration.',
      results: [
        { metric: '3x', label: 'Mobile Conversion Rate', icon: TrendingUp },
        { metric: '150K', label: 'Active Monthly Users', icon: Users },
        { metric: '40%', label: 'Revenue Growth', icon: DollarSign }
      ],
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1576272531110-2a342fe22342',
      duration: '3 months'
    },
    {
      title: 'HealthTech Telemedicine Platform',
      client: 'Healthcare Provider (Australia)',
      industry: 'Healthcare / Telemedicine',
      challenge: 'Needed HIPAA-compliant telemedicine platform for virtual consultations during pandemic with secure video calls and prescription management.',
      solution: 'Built secure telemedicine SaaS platform with video consultations, EHR integration, prescription management, appointment scheduling, and patient portal.',
      results: [
        { metric: '50K+', label: 'Virtual Consultations', icon: Users },
        { metric: '95%', label: 'Patient Satisfaction', icon: TrendingUp },
        { metric: 'HIPAA', label: 'Compliant & Certified', icon: Users }
      ],
      technologies: ['Next.js', 'Python', 'PostgreSQL', 'WebRTC', 'AWS'],
      image: 'https://images.unsplash.com/photo-1655393001768-d946c97d6fd1',
      duration: '5 months'
    },
    {
      title: 'FinTech Investment Platform',
      client: 'Investment Firm (Singapore)',
      industry: 'Finance / Investment',
      challenge: 'Manual investment tracking and reporting consuming 20 hours/week. Needed automated portfolio management and real-time market data integration.',
      solution: 'Developed automated investment platform with real-time market data, portfolio analytics, risk assessment AI, automated reporting, and client portal.',
      results: [
        { metric: '90%', label: 'Time Saved on Reporting', icon: TrendingUp },
        { metric: '$5M', label: 'Assets Under Management', icon: DollarSign },
        { metric: '200+', label: 'Active Investors', icon: Users }
      ],
      technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3',
      duration: '5 months'
    },
    {
      title: 'EdTech Learning Management System',
      client: 'Education Company (India)',
      industry: 'Education / E-learning',
      challenge: 'Fragmented learning tools causing poor student engagement. Needed unified platform for courses, assessments, and student progress tracking.',
      solution: 'Built comprehensive LMS with video streaming, interactive assessments, progress tracking, gamification, instructor dashboard, and mobile apps.',
      results: [
        { metric: '100K+', label: 'Students Enrolled', icon: Users },
        { metric: '4.8/5', label: 'Average Rating', icon: TrendingUp },
        { metric: '70%', label: 'Completion Rate Increase', icon: TrendingUp }
      ],
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'AWS S3', 'Socket.io'],
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
      duration: '4 months'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold">Success Stories</h1>
            <p className="text-xl text-slate-300">
              Real results for real businesses. See how we've helped companies across industries transform 
              their operations with AI and custom software solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="space-y-20">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="max-w-6xl mx-auto">
                <Card className="overflow-hidden hover:shadow-2xl transition-shadow">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="relative h-96 lg:h-auto">
                      <Image 
                        src={study.image} 
                        alt={study.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    
                    <div className="p-8 lg:p-12 space-y-6">
                      <div>
                        <div className="text-sm text-blue-600 font-semibold mb-2">{study.industry}</div>
                        <h2 className="text-3xl font-bold mb-3">{study.title}</h2>
                        <p className="text-muted-foreground">{study.client}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-bold mb-2">Challenge</h3>
                        <p className="text-muted-foreground">{study.challenge}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-bold mb-2">Solution</h3>
                        <p className="text-muted-foreground">{study.solution}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-bold mb-4">Results</h3>
                        <div className="grid grid-cols-3 gap-4">
                          {study.results.map((result, i) => (
                            <div key={i} className="text-center">
                              <result.icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                              <div className="text-2xl font-bold text-blue-600">{result.metric}</div>
                              <div className="text-xs text-muted-foreground">{result.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-bold mb-2">Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                          {study.technologies.map((tech, i) => (
                            <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        Duration: {study.duration}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}