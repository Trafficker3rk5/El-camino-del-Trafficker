'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { BlogHeader } from '@/components/blog/blog-header'
import { BlogFooter } from '@/components/blog/blog-footer'
import { Paywall } from '@/components/blog/paywall'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Clock, Calendar, User, ArrowLeft, Lock, Crown } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'

interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  readTime: number
  requiredPlan: string
  createdAt: string
  featured: boolean
  tags: string[]
}

export default function ArticlePage() {
  const params = useParams()
  const slug = params.slug as string
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [readingProgress, setReadingProgress] = useState(0)
  const [showPaywall, setShowPaywall] = useState(false)
  const { user, isAuthenticated, canReadArticle, incrementReadingCount } = useAuth()

  useEffect(() => {
    if (slug) {
      fetchArticle()
    }
  }, [slug])

  const fetchArticle = async () => {
    try {
      const response = await fetch(`/api/articles/${slug}`)
      if (response.ok) {
        const data = await response.json()
        setArticle(data.article)
        
        // Check if user can read this article
        if (!canReadArticle(data.article.requiredPlan)) {
          setShowPaywall(true)
        }
      }
    } catch (error) {
      console.error('Error fetching article:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleScroll = () => {
    if (!article || showPaywall) return

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
    const scrolled = (winScroll / height) * 100

    setReadingProgress(scrolled)

    // Track reading progress
    if (user && scrolled > 25) {
      trackReadingProgress(scrolled)
    }

    // Show paywall at 60% for free users on premium content
    if (
      !isAuthenticated && 
      article.requiredPlan !== 'free' && 
      scrolled > 60
    ) {
      setShowPaywall(true)
    }
  }

  const trackReadingProgress = async (progress: number) => {
    if (!user) return

    try {
      await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          articleId: article?.id,
          percentage: progress
        })
      })
    } catch (error) {
      console.error('Error tracking reading:', error)
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [article, showPaywall, user])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-64 bg-muted rounded"></div>
            </div>
          </div>
        </main>
        <BlogFooter />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Artículo no encontrado</h1>
            <p className="text-muted-foreground mb-6">El artículo que buscas no existe o ha sido eliminado.</p>
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al inicio
              </Link>
            </Button>
          </div>
        </main>
        <BlogFooter />
      </div>
    )
  }

  const isPremium = article.requiredPlan !== 'free'
  const isPlusOnly = article.requiredPlan === 'plus'

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      
      <main>
        {/* Reading Progress Bar */}
        {readingProgress > 0 && (
          <div className="fixed top-16 left-0 right-0 z-40 bg-background/95 backdrop-blur border-b">
            <div className="container mx-auto px-4 py-2">
              <Progress value={readingProgress} className="h-1" />
            </div>
          </div>
        )}

        {/* Article Header */}
        <article className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Link href="/" className="hover:text-primary">Inicio</Link>
              <span>/</span>
              <Link href="/articulos" className="hover:text-primary">Artículos</Link>
              <span>/</span>
              <span className="text-foreground">{article.title}</span>
            </div>

            {/* Article Meta */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                {article.category && (
                  <Badge variant="secondary">{article.category}</Badge>
                )}
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {article.readTime} min de lectura
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {new Date(article.createdAt).toLocaleDateString('es-MX', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
                {isPremium && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    {isPlusOnly ? (
                      <>
                        <Crown className="w-3 h-3" />
                        Plus
                      </>
                    ) : (
                      <>
                        <Lock className="w-3 h-3" />
                        Premium
                      </>
                    )}
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {article.excerpt}
                </p>
              )}
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              {showPaywall ? (
                <Paywall 
                  articleTitle={article.title}
                  readingProgress={readingProgress}
                  variant="full"
                />
              ) : (
                <div 
                  className="article-content leading-relaxed space-y-6"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              )}
            </div>

            {/* Article Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Etiquetas</h3>
                <div className="flex flex-wrap gap-2">
                  {JSON.parse(article.tags).map((tag: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Related Articles CTA */}
            {!showPaywall && (
              <Card className="mt-12 p-8 text-center bg-gradient-to-r from-primary/5 to-primary/10">
                <CardContent className="space-y-4">
                  <h3 className="text-2xl font-bold">¿Disfrutaste este artículo?</h3>
                  <p className="text-muted-foreground">
                    Explora más contenido exclusivo y lleva tus habilidades al siguiente nivel.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild>
                      <Link href="/articulos">Ver más artículos</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/planes">Ver planes de suscripción</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </article>
      </main>

      <BlogFooter />
    </div>
  )
}