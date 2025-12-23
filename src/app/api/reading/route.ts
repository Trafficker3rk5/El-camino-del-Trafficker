import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { userId, articleId, percentage } = await request.json()

    if (!userId || !articleId) {
      return NextResponse.json(
        { error: 'UserId y ArticleId son requeridos' },
        { status: 400 }
      )
    }

    const reading = await db.articleReading.upsert({
      where: {
        userId_articleId: {
          userId,
          articleId
        }
      },
      update: {
        percentage: percentage || 0,
        readAt: new Date()
      },
      create: {
        userId,
        articleId,
        percentage: percentage || 0
      }
    })

    return NextResponse.json({
      success: true,
      reading
    })

  } catch (error) {
    console.error('Track reading error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'UserId es requerido' },
        { status: 400 }
      )
    }

    const readings = await db.articleReading.findMany({
      where: { userId },
      include: {
        article: {
          select: {
            id: true,
            title: true,
            slug: true,
            category: true,
            readTime: true,
            createdAt: true
          }
        }
      },
      orderBy: { readAt: 'desc' }
    })

    // Calculate reading stats
    const totalReadings = readings.length
    const completedReadings = readings.filter(r => r.percentage >= 80).length
    const averageProgress = readings.length > 0 
      ? readings.reduce((sum, r) => sum + r.percentage, 0) / readings.length 
      : 0

    return NextResponse.json({
      success: true,
      readings,
      stats: {
        totalReadings,
        completedReadings,
        averageProgress: Math.round(averageProgress)
      }
    })

  } catch (error) {
    console.error('Get readings error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}