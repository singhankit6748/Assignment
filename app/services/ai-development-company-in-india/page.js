import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Brain, TrendingUp, Shield, Zap, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'AI Development Company in India | Machine Learning Solutions',
  description: 'Leading AI development company in India offering custom machine learning, NLP, computer vision, and predictive analytics solutions. Transform your business with AI. Get free consultation.',
  keywords: ['AI development company in India', 'machine learning solutions', 'artificial intelligence services', 'AI solutions provider', 'custom AI development'],
  openGraph: {
    title: 'AI Development Company in India - Zentriva Technologies',
    description: 'Custom AI and machine learning solutions for businesses worldwide.',
    url: 'https://zentriva.com/services/ai-development-company-in-india',
    images: [{ url: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b' }]
  }
}

export default function AIServicePage() {
  const benefits = [
    { title: 'Increased Efficiency', description: 'Automate repetitive tasks and optimize workflows with intelligent AI systems', icon: Zap },
    { title: 'Data-Driven Insights', description: 'Extract actionable insights from your data with advanced analytics and ML models', icon: TrendingUp },
    { title: 'Enhanced Security', description: 'AI-powered threat detection and anomaly identification to protect your systems', icon: Shield },
    { title: 'Competitive Advantage', description: 'Stay ahead with cutting-edge AI technology that differentiates your business', icon: Brain }
  ]

  const process = [
    { step: '01', title: 'Discovery & Analysis', description: 'We analyze your business requirements, data infrastructure, and identify AI opportunities.' },
    { step: '02', title: 'Strategy & Planning', description: 'Develop a comprehensive AI roadmap with clear milestones, timelines, and success metrics.' },
    { step: '03', title: 'Development & Training', description: 'Build and train custom AI models using your data with iterative refinement and validation.' },
    { step: '04', title: 'Integration & Deployment', description: 'Seamlessly integrate AI solutions into your existing systems with minimal disruption.' },
    { step: '05', title: 'Monitoring & Optimization', description: 'Continuous monitoring, performance optimization, and model retraining for sustained accuracy.' }
  ]

  const offerings = [
    'Machine Learning Model Development',
    'Natural Language Processing (NLP)',
    'Computer Vision & Image Recognition',
    'Predictive Analytics & Forecasting',
    'Chatbot & Virtual Assistant Development',
    'Recommendation Systems',
    'Speech Recognition & Synthesis',
    'AI-Powered Automation',
    'Deep Learning Solutions',
    'AI Consulting & Strategy',
    'Model Training & Fine-tuning',
    'AI Integration Services'
  ]

  const faqs = [
    {
      question: 'Why choose Zentriva as your AI development company in India?',
      answer: 'Zentriva combines deep AI expertise with cost-effective Indian talent. Our team of 50+ AI engineers has delivered 200+ successful projects globally. We offer personalized solutions, transparent communication, and proven results across industries like healthcare, fintech, and e-commerce.'
    },
    {
      question: 'What AI technologies and frameworks do you work with?',
      answer: 'We work with cutting-edge AI technologies including TensorFlow, PyTorch, scikit-learn, Keras, OpenAI APIs, Hugging Face transformers, LangChain, and more. Our team stays updated with the latest AI advancements to provide modern solutions.'
    },
    {
      question: 'How long does it take to develop a custom AI solution?',
      answer: 'Timeline varies based on project complexity. A simple AI integration can take 2-4 weeks, while complex machine learning systems may require 3-6 months. We follow agile methodology with regular deliverables every 2 weeks.'
    },
    {
      question: 'Do you provide AI consulting services?',
      answer: 'Yes, we offer comprehensive AI consulting to help you identify AI opportunities, assess feasibility, design architecture, and create implementation roadmaps. Book a free consultation to discuss your needs.'
    },
    {
      question: 'Can you integrate AI into our existing software?',
      answer: 'Absolutely! We specialize in seamlessly integrating AI capabilities into existing applications through APIs, microservices, or embedded models. We ensure minimal disruption to your current operations.'
    },
    {
      question: 'What industries do you serve?',
      answer: 'We serve diverse industries including healthcare, finance, e-commerce, education, logistics, manufacturing, and SaaS. Our AI solutions are customized to meet specific industry requirements and compliance standards.'
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
              <Brain className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">Artificial Intelligence Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              AI Development Company in India
            </h1>
            
            <p className="text-xl text-slate-300">
              Partner with India's leading AI development company to build intelligent solutions that transform your business. 
              We specialize in machine learning, natural language processing, computer vision, and predictive analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                  Get Free AI Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2 className="text-3xl font-bold mb-6">Leading AI Development Company in India</h2>
            <p className="text-lg text-muted-foreground mb-4">
              In today's rapidly evolving digital landscape, artificial intelligence is no longer a luxury—it's a necessity. 
              As a premier AI development company in India, Zentriva Technologies helps businesses worldwide harness the power 
              of AI to automate processes, gain competitive advantages, and unlock new revenue streams.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Our team of experienced AI engineers and data scientists has delivered over 200 successful AI projects across 
              industries including healthcare, finance, e-commerce, education, and logistics. We combine deep technical expertise 
              with business acumen to create AI solutions that deliver measurable ROI.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Whether you're looking to implement machine learning for predictive analytics, build intelligent chatbots for 
              customer service, develop computer vision systems for quality control, or create recommendation engines for 
              personalization, Zentriva has the expertise and experience to bring your AI vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our AI Development Services</h2>
            <p className="text-xl text-muted-foreground">Comprehensive artificial intelligence solutions tailored to your needs</p>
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

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Benefits of AI for Your Business</h2>
            <p className="text-xl text-muted-foreground">Why businesses choose AI solutions</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <Card key={idx} className="text-center hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  <CardDescription className="text-base">{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our AI Development Process</h2>
            <p className="text-xl text-muted-foreground">From concept to deployment in 5 structured phases</p>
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

      {/* FAQ Section with Schema */}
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
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Implement AI in Your Business?</h2>
            <p className="text-xl text-blue-100">
              Schedule a free consultation with our AI experts to discuss your project requirements and explore how 
              artificial intelligence can transform your business operations.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 text-lg px-8 py-6">
                Book Free AI Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
              }
            }))
          })
        }}
      />
    </div>
  )
}