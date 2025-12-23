import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const article = await db.article.findUnique({
      where: { slug, published: true },
      include: {
        articleReadings: {
          select: {
            percentage: true,
            readAt: true
          }
        }
      }
    })

    if (!article) {
      return NextResponse.json(
        { error: 'Artículo no encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      article
    })

  } catch (error) {
    console.error('Get article error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}