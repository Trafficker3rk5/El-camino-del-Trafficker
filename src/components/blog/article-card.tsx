'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, Calendar, ArrowRight, Lock } from 'lucide-react'
import { ArticleWithPlan } from '@/lib/blog'
import Link from 'next/link'

interface ArticleCardProps {
  article: ArticleWithPlan
  showExcerpt?: boolean
  compact?: boolean
}

export function ArticleCard({ article, showExcerpt = true, compact = false }: ArticleCardProps) {
  const isPremium = article.requiredPlan === 'blog' || article.requiredPlan === 'plus'
  const isPlusOnly = article.requiredPlan === 'plus'

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-primary">
      <CardHeader className={compact ? 'pb-2' : ''}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {article.category && (
                <Badge variant="secondary" className="text-xs">
                  {article.category}
                </Badge>
              )}
              {article.readTime && (
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {article.readTime} min
                </div>
              )}
            </div>
            <CardTitle className={`group-hover:text-primary transition-colors ${compact ? 'text-lg' : 'text-xl'}`}>
              <div className="flex items-center gap-2">
                {article.title}
                {isPremium && (
                  <Lock className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      
      {showExcerpt && article.excerpt && (
        <CardContent className={compact ? 'pt-0' : ''}>
          <CardDescription className="text-sm leading-relaxed">
            {article.excerpt}
          </CardDescription>
        </CardContent>
      )}
      
      <CardFooter className="pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center text-xs text-muted-foreground">
            <Calendar className="w-3 h-3 mr-1" />
            {new Date(article.createdAt).toLocaleDateString('es-MX', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })}
          </div>
          <Button variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
            Leer más
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}