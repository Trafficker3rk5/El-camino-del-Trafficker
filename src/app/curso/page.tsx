'use client'

import { useEffect, useState } from 'react'
import { BlogHeader } from '@/components/blog/blog-header'
import { BlogFooter } from '@/components/blog/blog-footer'
import { SubscriptionPlans } from '@/components/blog/subscription-plans'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { PlayCircle, Lock, Clock, CheckCircle, Crown, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'

interface Course {
  id: string
  title: string
  slug: string
  description: string
  content: string
  duration: number
  order: number
  published: boolean
  createdAt: string
  updatedAt: string
  completed?: boolean
}

export default function CoursePage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const { isPlusSubscriber, isAuthenticated } = useAuth()

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses')
      if (response.ok) {
        const data = await response.json()
        setCourses(data.courses || [])
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-12 bg-muted rounded w-1/2"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-64 bg-muted rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </main>
        <BlogFooter />
      </div>
    )
  }

  if (!isAuthenticated || !isPlusSubscriber) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <Card className="text-center p-12">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Crown className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-3xl mb-4">Contenido exclusivo Plus</CardTitle>
              <CardDescription className="text-lg mb-8">
                El curso completo de Trafficker está disponible exclusivamente para suscriptores Plus.
                Accede a estrategias avanzadas, casos de estudio y herramientas profesionales.
              </CardDescription>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="text-left p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">¿Qué incluye el curso?</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Módulos de Facebook Ads avanzado</li>
                      <li>• Google Ads mastery</li>
                      <li>• Funnel building profesional</li>
                      <li>• Email marketing automation</li>
                      <li>• Casos de estudio reales</li>
                    </ul>
                  </div>
                  <div className="text-left p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Beneficios Plus</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Acceso ilimitado al blog</li>
                      <li>• Curso completo de Trafficker</li>
                      <li>• Herramientas internas con IA</li>
                      <li>• Soporte VIP personalizado</li>
                      <li>• Contenido futuro exclusivo</li>
                    </ul>
                  </div>
                </div>
                <Button size="lg" className="text-lg px-8" asChild>
                  <a 
                    href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=e2a59e3fd83f4aaaae51650e3328584d"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    Unirme a Trafficker Plus
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </main>
        
        {/* Subscription Plans */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto">
            <SubscriptionPlans />
          </div>
        </section>
        
        <BlogFooter />
      </div>
    )
  }

  const completedCourses = courses.filter(course => course.completed).length
  const totalCourses = courses.length
  const progressPercentage = totalCourses > 0 ? (completedCourses / totalCourses) * 100 : 0

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      
      <main>
        {/* Course Header */}
        <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Crown className="w-4 h-4 mr-2" />
                Contenido exclusivo Plus
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold">
                Curso de Trafficker
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Domina el arte del tráfico digital con nuestro curso completo diseñado por expertos de la industria.
              </p>
              
              {/* Progress Overview */}
              <Card className="max-w-md mx-auto">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium">Tu progreso</span>
                    <span className="text-sm text-muted-foreground">
                      {completedCourses}/{totalCourses} módulos
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="mb-2" />
                  <p className="text-xs text-muted-foreground">
                    {Math.round(progressPercentage)}% completado
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Course Modules */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Módulos del curso</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Aprende paso a paso todas las estrategias y técnicas para convertirte en un trafficker profesional.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, index) => (
                  <Card key={course.id} className="group hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            course.completed 
                              ? 'bg-green-100 text-green-600' 
                              : 'bg-primary/10 text-primary'
                          }`}>
                            {course.completed ? (
                              <CheckCircle className="w-5 h-5" />
                            ) : (
                              <PlayCircle className="w-5 h-5" />
                            )}
                          </div>
                          <div>
                            <Badge variant="outline" className="text-xs mb-2">
                              Módulo {index + 1}
                            </Badge>
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {course.title}
                            </CardTitle>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <CardDescription className="text-sm leading-relaxed">
                        {course.description}
                      </CardDescription>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration} min
                        </div>
                        {course.completed && (
                          <Badge variant="secondary" className="text-xs">
                            Completado
                          </Badge>
                        )}
                      </div>
                      
                      <Button 
                        className="w-full" 
                        variant={course.completed ? "secondary" : "default"}
                        asChild
                      >
                        <Link href={`/curso/${course.slug}`}>
                          {course.completed ? 'Repasar módulo' : 'Comenzar módulo'}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {courses.length === 0 && (
                <Card className="text-center p-12">
                  <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <CardTitle className="text-xl mb-2">Próximamente</CardTitle>
                  <CardDescription>
                    Estamos preparando contenido increíble para ti. Los módulos del curso estarán disponibles muy pronto.
                  </CardDescription>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl font-bold">Recursos adicionales</h2>
              <p className="text-muted-foreground">
                Como suscriptor Plus, también tienes acceso a herramientas exclusivas y recursos complementarios.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="mb-2">Herramientas IA</CardTitle>
                  <CardDescription>
                    Acceso a herramientas internas desarrolladas con IA para optimizar tus campañas.
                  </CardDescription>
                </Card>
                <Card className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Crown className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="mb-2">Soporte VIP</CardTitle>
                  <CardDescription>
                    Asesoría personalizada y acceso prioritario a nuestro equipo de expertos.
                  </CardDescription>
                </Card>
              </div>
              <Button variant="outline" asChild>
                <Link href="/herramientas">
                  Explorar herramientas
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <BlogFooter />
    </div>
  )
}