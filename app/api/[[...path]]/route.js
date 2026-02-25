import { MongoClient } from 'mongodb'
import { NextResponse } from 'next/server'

let cachedClient = null

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient
  }

  const client = await MongoClient.connect(process.env.MONGO_URL)
  cachedClient = client
  return client
}

// Contact Form API
export async function POST(request) {
  try {
    const url = new URL(request.url)
    const pathname = url.pathname

    // Newsletter subscription
    if (pathname.includes('/newsletter')) {
      const { email } = await request.json()
      
      if (!email || !email.includes('@')) {
        return NextResponse.json(
          { error: 'Valid email is required' },
          { status: 400 }
        )
      }

      const client = await connectToDatabase()
      const db = client.db('zentriva')
      
      await db.collection('newsletter').insertOne({
        email,
        subscribedAt: new Date(),
        source: 'website'
      })

      return NextResponse.json(
        { message: 'Successfully subscribed to newsletter' },
        { status: 200 }
      )
    }

    // Contact form submission
    if (pathname.includes('/contact')) {
      const { name, email, company, phone, message } = await request.json()
      
      if (!name || !email || !message) {
        return NextResponse.json(
          { error: 'Name, email, and message are required' },
          { status: 400 }
        )
      }

      const client = await connectToDatabase()
      const db = client.db('zentriva')
      
      await db.collection('contacts').insertOne({
        name,
        email,
        company: company || '',
        phone: phone || '',
        message,
        submittedAt: new Date(),
        status: 'new'
      })

      return NextResponse.json(
        { message: 'Message sent successfully. We will contact you within 24 hours.' },
        { status: 200 }
      )
    }

    return NextResponse.json(
      { error: 'Not found' },
      { status: 404 }
    )
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Get contact submissions (for admin)
export async function GET(request) {
  try {
    const url = new URL(request.url)
    const pathname = url.pathname

    if (pathname.includes('/contacts')) {
      const client = await connectToDatabase()
      const db = client.db('zentriva')
      
      const contacts = await db.collection('contacts')
        .find({})
        .sort({ submittedAt: -1 })
        .limit(50)
        .toArray()

      return NextResponse.json({ contacts }, { status: 200 })
    }

    if (pathname.includes('/newsletter')) {
      const client = await connectToDatabase()
      const db = client.db('zentriva')
      
      const subscribers = await db.collection('newsletter')
        .find({})
        .sort({ subscribedAt: -1 })
        .limit(50)
        .toArray()

      return NextResponse.json({ subscribers }, { status: 200 })
    }

    return NextResponse.json(
      { error: 'Not found' },
      { status: 404 }
    )
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}