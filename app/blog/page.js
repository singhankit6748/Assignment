import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Calendar, Tag } from 'lucide-react'

export const metadata = {
  title: 'Blog - AI & Software Development Insights | Zentriva',
  description: 'Stay updated with the latest trends in AI, machine learning, software development, and SaaS. Expert insights, tutorials, and industry analysis from Zentriva Technologies.',
  openGraph: {
    title: 'Blog - Zentriva Technologies',
    url: 'https://zentriva.com/blog'
  }
}

export default function BlogPage() {
  const blogs = [
    {
      title: 'Top 10 AI Trends Transforming Software Development in 2025',
      excerpt: 'Artificial intelligence is revolutionizing how we build software. From AI-powered code generation to intelligent testing and deployment automation, the landscape is changing rapidly. Discover the top 10 AI trends that every software development company should watch in 2025.',
      slug: 'ai-trends-2025',
      date: '2025-01-15',
      category: 'AI Insights',
      readTime: '8 min read'
    },
    {
      title: 'How to Choose the Right AI Development Company for Your Startup',
      excerpt: 'Selecting the right AI development partner can make or break your project. Learn the key factors to evaluate including technical expertise, industry experience, communication practices, pricing models, and portfolio quality when choosing an AI development company in India or globally.',
      slug: 'choose-ai-development-company',
      date: '2025-01-10',
      category: 'Business Guide',
      readTime: '10 min read'
    },
    {
      title: 'Building Scalable SaaS Applications: Best Practices for 2025',
      excerpt: 'Learn the architecture patterns, technology choices, and development practices for building enterprise-grade SaaS platforms. This comprehensive guide covers multi-tenancy, database design, caching strategies, API development, and infrastructure considerations.',
      slug: 'scalable-saas-best-practices',
      date: '2025-01-05',
      category: 'Development',
      readTime: '12 min read'
    },
    {
      title: 'Machine Learning Model Deployment: From Training to Production',
      excerpt: 'Deploying machine learning models to production involves challenges like model versioning, monitoring, scaling, and maintaining accuracy. Explore best practices for MLOps, containerization, API design, and monitoring strategies.',
      slug: 'ml-model-deployment-guide',
      date: '2024-12-28',
      category: 'AI Insights',
      readTime: '15 min read'
    },
    {
      title: 'Custom Software vs Off-the-Shelf: Making the Right Choice',
      excerpt: 'Should you invest in custom software development or use existing solutions? Analyze the trade-offs in terms of cost, flexibility, scalability, and competitive advantage to make an informed decision for your business.',
      slug: 'custom-vs-off-shelf-software',
      date: '2024-12-20',
      category: 'Business Guide',
      readTime: '7 min read'
    },
    {
      title: 'React Native vs Flutter: Which Framework to Choose in 2025?',
      excerpt: 'Comprehensive comparison of React Native and Flutter for cross-platform mobile app development. Evaluate performance, developer experience, ecosystem, and use cases to select the right framework.',
      slug: 'react-native-vs-flutter-2025',
      date: '2024-12-15',
      category: 'Mobile Development',
      readTime: '10 min read'
    },
    {
      title: 'Microservices Architecture: When and How to Implement',
      excerpt: 'Microservices offer scalability and flexibility but add complexity. Learn when to adopt microservices architecture, how to design service boundaries, handle inter-service communication, and manage distributed systems.',
      slug: 'microservices-architecture-guide',
      date: '2024-12-10',
      category: 'Architecture',
      readTime: '14 min read'
    },
    {
      title: 'AI Chatbots: Implementation Guide for Businesses',
      excerpt: 'Step-by-step guide to implementing AI chatbots for customer service, lead generation, and user engagement. Learn about NLP models, conversation design, integration strategies, and measuring chatbot performance.',
      slug: 'ai-chatbot-implementation-guide',
      date: '2024-12-05',
      category: 'AI Insights',
      readTime: '11 min read'
    },
    {
      title: 'SaaS Security Best Practices: Protecting Multi-Tenant Data',
      excerpt: 'Security is paramount in SaaS applications. Explore authentication strategies, data encryption, tenant isolation, API security, compliance requirements (GDPR, SOC 2), and incident response planning.',
      slug: 'saas-security-best-practices',
      date: '2024-11-28',
      category: 'Security',
      readTime: '13 min read'
    }
  ]

  const categories = ['All', 'AI Insights', 'Development', 'Business Guide', 'Mobile Development', 'Architecture', 'Security']

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold">Insights & Articles</h1>
            <p className="text-xl text-slate-300">
              Expert perspectives on AI, software development, SaaS, and technology trends shaping the future.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-slate-50 dark:bg-slate-900 border-b">
        <div className="container px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-full bg-white dark:bg-slate-800 hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogs.map((blog, idx) => (
              <Link href={`/blog/${blog.slug}`} key={idx}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        {blog.readTime}
                      </div>
                    </div>
                    <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-full text-xs font-semibold mb-3">
                      {blog.category}
                    </div>
                    <CardTitle className="text-xl line-clamp-2 mb-3">{blog.title}</CardTitle>
                    <CardDescription className="line-clamp-3 text-base">{blog.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-blue-600 font-semibold flex items-center hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}