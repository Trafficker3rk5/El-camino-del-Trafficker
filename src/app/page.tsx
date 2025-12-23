'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, BookOpen, Users, Target, Zap, Crown } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">El Camino del Trafficker</h1>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                Iniciar sesión
              </Button>
              <Button size="sm">
                <Crown className="w-4 h-4 mr-2" />
                Suscribirse
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="container mx-auto text-center space-y-8">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              <Crown className="w-4 h-4 mr-2" />
              Blog exclusivo para profesionales del marketing digital
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
              El Camino del <span className="text-primary">Trafficker</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Estrategias reales, frameworks y experiencia práctica para dominar el tráfico digital y escalar tus resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                <BookOpen className="w-5 h-5 mr-2" />
                Explorar artículos
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <Crown className="w-5 h-5 mr-2" />
                Ver planes de suscripción
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 border-y">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">150+</div>
                <div className="text-sm text-muted-foreground">Artículos premium</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Lectores mensuales</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">Satisfacción</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Soporte premium</div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">¿Qué encontrarás en el blog?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Todo el conocimiento que necesitas para convertirte en un trafficker de élite.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="mb-2">Estrategias probadas</CardTitle>
                <CardDescription>
                  Técnicas validadas en campañas reales con resultados medibles y escalables.
                </CardDescription>
              </Card>
              
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="mb-2">Casos de estudio</CardTitle>
                <CardDescription>
                  Análisis detallados de campañas exitosas y lecciones aprendidas.
                </CardDescription>
              </Card>
              
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="mb-2">Herramientas y recursos</CardTitle>
                <CardDescription>
                  Acceso a herramientas exclusivas y plantillas para optimizar tu trabajo.
                </CardDescription>
              </Card>
            </div>
          </div>
        </section>

        {/* Subscription Plans */}
        <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="container mx-auto">
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Elige tu plan</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Desbloquea contenido exclusivo y herramientas profesionales.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="border-primary shadow-lg scale-105">
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-medium">
                    POPULAR
                  </div>
                  
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl">Suscripción Blog</CardTitle>
                    <CardDescription className="text-sm">
                      Acceso ilimitado a todos los artículos del blog
                    </CardDescription>
                    <div className="pt-4">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-3xl font-bold">$149 MXN</span>
                        <span className="text-muted-foreground">/mes</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Acceso ilimitado a artículos</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Eliminación de límites de lectura</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Contenido editorial completo</span>
                      </li>
                    </ul>

                    <Button 
                      className="w-full" 
                      size="lg"
                      asChild
                    >
                      <a 
                        href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=38d6f24eb0b44ce68b25e0a937684065" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Suscribirme al blog
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl">Suscripción Plus</CardTitle>
                    <CardDescription className="text-sm">
                      Todo lo del blog + curso y herramientas exclusivas
                    </CardDescription>
                    <div className="pt-4">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-3xl font-bold">$490 MXN</span>
                        <span className="text-muted-foreground">/mes</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Acceso ilimitado al blog</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Curso completo de Trafficker</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Herramientas internas con IA</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-sm">Contenido futuro exclusivo</span>
                      </li>
                    </ul>

                    <Button 
                      className="w-full" 
                      size="lg"
                      asChild
                    >
                      <a 
                        href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=e2a59e3fd83f4aaaae51650e3328584d" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Unirme a Trafficker Plus
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <Card className="text-center p-12">
              <CardHeader className="space-y-4">
                <CardTitle className="text-3xl md:text-4xl">¿Listo para dominar el tráfico?</CardTitle>
                <CardDescription className="text-lg">
                  Únete a miles de profesionales que ya están transformando sus resultados.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="text-lg px-8">
                    <Users className="w-5 h-5 mr-2" />
                    Comenzar ahora
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8">
                    Ver más contenido
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Cancela en cualquier momento • Sin compromisos • Soporte 24/7
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-lg font-bold mb-4">El Camino del Trafficker</h3>
            <p className="text-sm text-muted-foreground">
              © 2026 Trafficker.com.mx. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}