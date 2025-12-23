import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const published = searchParams.get('published')

    // Build where clause
    const where: any = {}
    if (category) {
      where.category = category
    }
    if (published === 'true') {
      where.published = true
    }

    const tools = await db.tool.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({
      success: true,
      tools
    })

  } catch (error) {
    console.error('Get tools error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const tool = await request.json()

    const newTool = await db.tool.create({
      data: {
        name: tool.name,
        slug: tool.slug,
        description: tool.description,
        url: tool.url,
        content: tool.content,
        category: tool.category,
        published: tool.published || false
      }
    })

    return NextResponse.json({
      success: true,
      tool: newTool
    })

  } catch (error) {
    console.error('Create tool error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}