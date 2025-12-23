'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Lock, BookOpen, TrendingUp, ExternalLink } from 'lucide-react'
import { SubscriptionPlans } from './subscription-plans'

interface PaywallProps {
  articleTitle?: string
  readingProgress?: number
  variant?: 'full' | 'inline'
}

export function Paywall({ articleTitle, readingProgress = 0, variant = 'full' }: PaywallProps) {
  if (variant === 'inline') {
    return (
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Lock className="w-5 h-5 text-primary" />
            <Badge variant="secondary">Contenido exclusivo</Badge>
          </div>
          <h3 className="font-semibold mb-2">Este es contenido premium</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Suscríbete para continuar leyendo este y todos los artículos del blog.
          </p>
          <Button asChild className="w-full">
            <a 
              href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=38d6f24eb0b44ce68b25e0a937684065"
              target="_blank"
              rel="noopener noreferrer"
            >
              Suscribirme por $149 MXN/mes
            </a>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      {/* Reading Progress */}
      {readingProgress > 0 && (
        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-5 h-5 text-amber-500" />
              <span className="font-medium">Tu progreso de lectura</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mb-2">
              <div 
                className="bg-amber-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${readingProgress}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Has leído el {Math.round(readingProgress)}% de este artículo
            </p>
          </CardContent>
        </Card>
      )}

      {/* Main Paywall */}
      <Card className="border-2 border-primary/20">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <Badge variant="secondary" className="text-sm">El Camino del Trafficker</Badge>
          </div>
          <CardTitle className="text-2xl">Contenido exclusivo para suscriptores</CardTitle>
          <CardDescription className="text-base">
            {articleTitle ? (
              <>Este artículo es parte del contenido premium de "{articleTitle}"</>
            ) : (
              <>Accede a estrategias reales, frameworks y experiencia práctica suscribiéndote al blog o al plan Plus.</>
            )}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Benefits */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Blog ($149/mes)
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Acceso ilimitado a todos los artículos</li>
                <li>• Eliminación de límites de lectura</li>
                <li>• Contenido editorial completo</li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Plus ($490/mes)
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Todo lo del blog</li>
                <li>• Curso completo de Trafficker</li>
                <li>• Herramientas internas con IA</li>
              </ul>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button asChild className="w-full" size="lg">
              <a 
                href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=38d6f24eb0b44ce68b25e0a937684065"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                Suscribirme al blog
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
            
            <Button asChild variant="outline" className="w-full">
              <a 
                href="https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=e2a59e3fd83f4aaaae51650e3328584d"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                Unirme a Trafficker Plus
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>

          <div className="text-center text-xs text-muted-foreground">
            <p>Procesado seguro por Mercado Pago • Cancela cuando quieras</p>
          </div>
        </CardContent>
      </Card>

      {/* Full Plans Section */}
      <SubscriptionPlans />
    </div>
  )
}