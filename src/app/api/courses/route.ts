import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const published = searchParams.get('published')
    const userId = searchParams.get('userId')

    // Build where clause
    const where: any = {}
    if (published === 'true') {
      where.published = true
    }

    const courses = await db.course.findMany({
      where,
      orderBy: { order: 'asc' },
      include: userId ? {
        enrollments: {
          where: { userId },
          select: {
            completed: true,
            completedAt: true,
            progress: true
          }
        }
      } : false
    })

    // If userId is provided, add completion status
    if (userId) {
      const coursesWithStatus = courses.map(course => ({
        ...course,
        completed: course.enrollments && course.enrollments.length > 0 
          ? course.enrollments[0].completed 
          : false,
        progress: course.enrollments && course.enrollments.length > 0 
          ? course.enrollments[0].progress 
          : 0
      }))
      
      return NextResponse.json({
        success: true,
        courses: coursesWithStatus
      })
    }

    return NextResponse.json({
      success: true,
      courses
    })

  } catch (error) {
    console.error('Get courses error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const course = await request.json()

    const newCourse = await db.course.create({
      data: {
        title: course.title,
        slug: course.slug,
        description: course.description,
        content: course.content,
        duration: course.duration,
        order: course.order || 0,
        published: course.published || false
      }
    })

    return NextResponse.json({
      success: true,
      course: newCourse
    })

  } catch (error) {
    console.error('Create course error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}