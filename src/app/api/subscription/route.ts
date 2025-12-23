import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { email, name, plan, paymentId } = await request.json()

    if (!email) {
      return NextResponse.json(
        { error: 'Email es requerido' },
        { status: 400 }
      )
    }

    // Check if user already exists
    let user = await db.user.findUnique({
      where: { email },
      include: { subscriptionPlan: true }
    })

    if (!user) {
      // Create new user
      user = await db.user.create({
        data: {
          email,
          name: name || null,
          subscriptionId: plan === 'blog' || plan === 'plus' ? plan : null,
          subscriptionExpires: plan ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : null // 30 days from now
        },
        include: { subscriptionPlan: true }
      })
    } else {
      // Update existing user subscription
      user = await db.user.update({
        where: { email },
        data: {
          subscriptionId: plan === 'blog' || plan === 'plus' ? plan : null,
          subscriptionExpires: plan ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : null
        },
        include: { subscriptionPlan: true }
      })
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        subscriptionPlan: user.subscriptionPlan,
        subscriptionExpires: user.subscriptionExpires
      }
    })

  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email) {
      return NextResponse.json(
        { error: 'Email es requerido' },
        { status: 400 }
      )
    }

    const user = await db.user.findUnique({
      where: { email },
      include: { subscriptionPlan: true }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Usuario no encontrado' },
        { status: 404 }
      )
    }

    // Check if subscription is expired
    const isSubscriptionExpired = user.subscriptionExpires && 
      new Date(user.subscriptionExpires) < new Date()

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        subscriptionPlan: isSubscriptionExpired ? null : user.subscriptionPlan,
        subscriptionExpires: isSubscriptionExpired ? null : user.subscriptionExpires,
        isActive: !isSubscriptionExpired && !!user.subscriptionPlan
      }
    })

  } catch (error) {
    console.error('Get subscription error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}