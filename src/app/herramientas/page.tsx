'use client'

import { useEffect, useState } from 'react'
import { BlogHeader } from '@/components/blog/blog-header'
import { BlogFooter } from '@/components/blog/blog-footer'
import { SubscriptionPlans } from '@/components/blog/subscription-plans'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Crown, ExternalLink, Search, Zap, Target, TrendingUp, BarChart3, Palette, FileText } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'

interface Tool {
  id: string
  name: string
  slug: string
  description: string
  url?: string
  content?: string
  category: string
  published: boolean
  createdAt: string
  updatedAt: string
}

const toolCategories = [
  { name: 'Análisis', icon: BarChart3, color: 'bg-blue-100 text-blue-600' },
  { name: 'Generación', icon: Zap, color: 'bg-purple-100 text-purple-600' },
  { name: 'Optimización', icon: Target, color: 'bg-green-100 text-green-600' },
  { name: 'Diseño', icon: Palette, color: 'bg-pink-100 text-pink-600' },
  { name: 'Contenido', icon: FileText, color: 'bg-amber-100 text-amber-600' },
  { name: 'Reporting', icon: TrendingUp, color: 'bg-indigo-100 text-indigo-600' }
]

export default function ToolsPage() {
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const { isPlusSubscriber, isAuthenticated } = useAuth()

  useEffect(() => {
    fetchTools()
  }, [])

  const fetchTools = async () => {
    try {
      const response = await fetch('/api/tools')
      if (response.ok) {
        const data = await response.json()
        setTools(data.tools || [])
      }
    } catch (error) {
      console.error('Error fetching tools:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || tool.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-12 bg-muted rounded w-1/2"></div>
              <div className="h-64 bg-muted rounded"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-48 bg-muted rounded"></div>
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
              <CardTitle className="text-3xl mb-4">Herramientas exclusivas Plus</CardTitle>
              <CardDescription className="text-lg mb-8">
                Accede a nuestro conjunto de herramientas desarrolladas con IA para optimizar 
                tus campañas de marketing digital y maximizar tus resultados.
              </CardDescription>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="text-left p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Herramientas disponibles</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Generador de anuncios con IA</li>
                      <li>• Optimizador de budgets</li>
                      <li>• Analizador de competencia</li>
                      <li>• Creador de landing pages</li>
                      <li>• Dashboard de métricas</li>
                    </ul>
                  </div>
                  <div className="text-left p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Ventajas Plus</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Acceso a todas las herramientas</li>
                      <li>• Actualizaciones mensuales</li>
                      <li>• Soporte técnico prioritario</li>
                      <li>• Herramientas personalizadas</li>
                      <li>• Integración con APIs</li>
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

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      
      <main>
        {/* Tools Header */}
        <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Crown className="w-4 h-4 mr-2" />
                Herramientas exclusivas Plus
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold">
                Herramientas de Trafficker
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Accede a nuestro conjunto de herramientas desarrolladas con IA para optimizar 
                tus campañas y maximizar tus resultados.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-12 px-4 border-b">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="search"
                  placeholder="Buscar herramientas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 text-lg h-12"
                />
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={!selectedCategory ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory('')}
                >
                  Todas
                </Button>
                {toolCategories.map((category) => {
                  const Icon = category.icon
                  return (
                    <Button
                      key={category.name}
                      variant={selectedCategory === category.name ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.name)}
                      className="flex items-center gap-2"
                    >
                      <Icon className="w-4 h-4" />
                      {category.name}
                    </Button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto">
              {filteredTools.length === 0 ? (
                <Card className="text-center p-12">
                  <Zap className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <CardTitle className="text-xl mb-2">
                    {searchQuery || selectedCategory ? 'No se encontraron herramientas' : 'Próximamente'}
                  </CardTitle>
                  <CardDescription>
                    {searchQuery || selectedCategory 
                      ? 'Intenta ajustar tu búsqueda o filtros para encontrar lo que buscas.'
                      : 'Estamos desarrollando nuevas herramientas increíbles para ti.'
                    }
                  </CardDescription>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTools.map((tool) => {
                    const categoryInfo = toolCategories.find(c => c.name === tool.category)
                    const Icon = categoryInfo?.icon || Zap
                    
                    return (
                      <Card key={tool.id} className="group hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${categoryInfo?.color}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {tool.category}
                            </Badge>
                          </div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {tool.name}
                          </CardTitle>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          <CardDescription className="text-sm leading-relaxed">
                            {tool.description}
                          </CardDescription>
                          
                          <div className="flex gap-2">
                            {tool.url ? (
                              <Button asChild className="flex-1">
                                <a 
                                  href={tool.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  Abrir herramienta
                                </a>
                              </Button>
                            ) : (
                              <Button asChild className="flex-1">
                                <Link href={`/herramientas/${tool.slug}`}>
                                  <Zap className="w-4 h-4 mr-2" />
                                  Usar herramienta
                                </Link>
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Featured Tools Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl font-bold">¿Qué hacen nuestras herramientas?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 text-left">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="mb-2">Análisis Inteligente</CardTitle>
                  <CardDescription>
                    Analiza el rendimiento de tus campañas con IA y obtén insights 
                    accionables para optimizar tus resultados.
                  </CardDescription>
                </Card>
                <Card className="p-6 text-left">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-purple-600" />
                  </div>
                  <CardTitle className="mb-2">Generación Automática</CardTitle>
                  <CardDescription>
                    Crea anuncios, textos y creatividades automáticamente con nuestras 
                    herramientas de generación con IA.
                  </CardDescription>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BlogFooter />
    </div>
  )
}