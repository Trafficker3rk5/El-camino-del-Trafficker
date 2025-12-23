'use client'

import { useEffect, useState } from 'react'
import { BlogHeader } from '@/components/blog/blog-header'
import { BlogFooter } from '@/components/blog/blog-footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Crown, BookOpen, Target, TrendingUp, Calendar, User, Mail, LogOut, Settings } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'

interface ReadingStats {
  totalReadings: number
  completedReadings: number
  averageProgress: number
}

interface RecentReading {
  id: string
  article: {
    id: string
    title: string
    slug: string
    category: string
    readTime: number
    createdAt: string
  }
  percentage: number
  readAt: string
}

export default function DashboardPage() {
  const [readingStats, setReadingStats] = useState<ReadingStats | null>(null)
  const [recentReadings, setRecentReadings] = useState<RecentReading[]>([])
  const [loading, setLoading] = useState(true)
  const { user, isAuthenticated, isSubscribed, isPlusSubscriber, logout } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchUserData()
    }
  }, [isAuthenticated, user])

  const fetchUserData = async () => {
    try {
      // Fetch reading stats
      const readingsResponse = await fetch(`/api/reading?userId=${user?.id}`)
      if (readingsResponse.ok) {
        const data = await readingsResponse.json()
        setReadingStats(data.stats)
        setRecentReadings(data.readings.slice(0, 5)) // Last 5 readings
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto">
            <Card className="text-center p-8">
              <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <CardTitle className="text-2xl mb-4">Inicia sesión</CardTitle>
              <CardDescription className="mb-6">
                Para acceder a tu dashboard, necesitas iniciar sesión con tu correo electrónico.
              </CardDescription>
              <Button className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Iniciar sesión con email
              </Button>
            </Card>
          </div>
        </main>
        <BlogFooter />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-12 bg-muted rounded w-1/3"></div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="h-32 bg-muted rounded"></div>
                <div className="h-32 bg-muted rounded"></div>
                <div className="h-32 bg-muted rounded"></div>
              </div>
              <div className="h-64 bg-muted rounded"></div>
            </div>
          </div>
        </main>
        <BlogFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">Mi Dashboard</h1>
              <p className="text-muted-foreground">
                Bienvenido de vuelta, {user?.name || user?.email}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configuración
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar sesión
              </Button>
            </div>
          </div>

          {/* User Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Información de la cuenta
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nombre</p>
                  <p className="font-medium">{user?.name || 'No especificado'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Plan</p>
                  <div className="flex items-center gap-2">
                    {isPlusSubscriber ? (
                      <Badge className="bg-gradient-to-r from-amber-500 to-amber-600">
                        <Crown className="w-3 h-3 mr-1" />
                        Plus
                      </Badge>
                    ) : isSubscribed ? (
                      <Badge variant="secondary">
                        Blog
                      </Badge>
                    ) : (
                      <Badge variant="outline">Gratis</Badge>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Miembro desde</p>
                  <p className="font-medium">
                    {user?.subscriptionExpires ? (
                      new Date(user.subscriptionExpires).toLocaleDateString('es-MX', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })
                    ) : (
                      'No suscrito'
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Artículos leídos</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{readingStats?.totalReadings || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Total de artículos
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completados</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{readingStats?.completedReadings || 0}</div>
                <p className="text-xs text-muted-foreground">
                  {readingStats?.totalReadings > 0 
                    ? `${Math.round((readingStats.completedReadings / readingStats.totalReadings) * 100)}% del total`
                    : '0% del total'
                  }
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Progreso promedio</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{readingStats?.averageProgress || 0}%</div>
                <p className="text-xs text-muted-foreground">
                  Promedio de lectura
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Acciones rápidas</CardTitle>
              <CardDescription>
                Accede rápidamente a las funciones más importantes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" asChild>
                  <Link href="/articulos">
                    <BookOpen className="w-6 h-6" />
                    <span>Explorar artículos</span>
                  </Link>
                </Button>
                {isPlusSubscriber && (
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" asChild>
                    <Link href="/curso">
                      <Target className="w-6 h-6" />
                      <span>Ver curso</span>
                    </Link>
                  </Button>
                )}
                {isPlusSubscriber && (
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" asChild>
                    <Link href="/herramientas">
                      <TrendingUp className="w-6 h-6" />
                      <span>Herramientas</span>
                    </Link>
                  </Button>
                )}
                {!isSubscribed && (
                  <Button className="h-auto p-4 flex flex-col gap-2" asChild>
                    <a 
                      href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=38d6f24eb0b44ce68b25e0a937684065"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Crown className="w-6 h-6" />
                      <span>Suscribirse</span>
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Actividad reciente</CardTitle>
              <CardDescription>
                Tus últimas lecturas y progreso
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentReadings.length === 0 ? (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No tienes actividad de lectura reciente. 
                    <Link href="/articulos" className="text-primary hover:underline ml-1">
                      Explora nuestros artículos
                    </Link>
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentReadings.map((reading) => (
                    <div key={reading.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{reading.article.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>{reading.article.category}</span>
                          <span>•</span>
                          <span>{reading.article.readTime} min</span>
                          <span>•</span>
                          <span>{new Date(reading.readAt).toLocaleDateString('es-MX')}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-sm font-medium">{Math.round(reading.percentage)}%</p>
                          <p className="text-xs text-muted-foreground">completado</p>
                        </div>
                        <Progress value={reading.percentage} className="w-16" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <BlogFooter />
    </div>
  )
}