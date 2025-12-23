'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Crown, Star, Check } from 'lucide-react'

interface SubscriptionPlansProps {
  className?: string
}

export function SubscriptionPlans({ className }: SubscriptionPlansProps) {
  const plans = [
    {
      id: 'blog',
      name: 'Suscripción Blog',
      price: '$149 MXN',
      period: '/mes',
      description: 'Acceso ilimitado a todos los artículos del blog',
      features: [
        'Acceso ilimitado a artículos',
        'Eliminación de límites de lectura',
        'Contenido editorial completo',
        'Soporte prioritario'
      ],
      icon: Star,
      badge: 'POPULAR',
      paymentUrl: 'https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=38d6f24eb0b44ce68b25e0a937684065',
      buttonText: 'Suscribirme al blog',
      popular: true
    },
    {
      id: 'plus',
      name: 'Suscripción Plus',
      price: '$490 MXN',
      period: '/mes',
      description: 'Todo lo del blog + curso y herramientas exclusivas',
      features: [
        'Acceso ilimitado al blog',
        'Curso completo de Trafficker',
        'Herramientas internas con IA',
        'Contenido futuro exclusivo',
        'Soporte VIP personalizado'
      ],
      icon: Crown,
      badge: 'PREMIUM',
      paymentUrl: 'https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=e2a59e3fd83f4aaaae51650e3328584d',
      buttonText: 'Unirme a Trafficker Plus',
      popular: false
    }
  ]

  return (
    <div className={`space-y-8 ${className}`}>
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold tracking-tight">Elige tu plan</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Desbloquea contenido exclusivo y herramientas profesionales para llevar tu conocimiento al siguiente nivel.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {plans.map((plan) => {
          const Icon = plan.icon
          return (
            <Card 
              key={plan.id}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
                plan.popular 
                  ? 'border-primary shadow-lg scale-105' 
                  : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-medium">
                  {plan.badge}
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 rounded-full ${plan.popular ? 'bg-primary/10' : 'bg-muted'}`}>
                    <Icon className={`w-6 h-6 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-sm">
                  {plan.description}
                </CardDescription>
                <div className="pt-4">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button 
                  asChild
                  className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                  size="lg"
                >
                  <a 
                    href={plan.paymentUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    {plan.buttonText}
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                      />
                    </svg>
                  </a>
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <p>Pagos procesados de forma segura por Mercado Pago</p>
        <p className="mt-1">Cancela en cualquier momento sin penalizaciones</p>
      </div>
    </div>
  )
}