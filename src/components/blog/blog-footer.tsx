import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Crown, Mail, Phone, MapPin } from 'lucide-react'

export function BlogFooter() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Contenido',
      links: [
        { name: 'Todos los artículos', href: '/articulos' },
        { name: 'Categorías', href: '/categorias' },
        { name: 'Curso de Trafficker', href: '/curso', premium: true },
        { name: 'Herramientas', href: '/herramientas', premium: true },
      ]
    },
    {
      title: 'Suscripción',
      links: [
        { name: 'Planes y precios', href: '/planes' },
        { name: 'Suscripción Blog', href: '/suscripcion/blog' },
        { name: 'Suscripción Plus', href: '/suscripcion/plus' },
        { name: 'Regalo de suscripción', href: '/regalo' },
      ]
    },
    {
      title: 'Soporte',
      links: [
        { name: 'Ayuda', href: '/ayuda' },
        { name: 'Contacto', href: '/contacto' },
        { name: 'Preguntas frecuentes', href: '/faq' },
        { name: 'Términos y condiciones', href: '/terminos' },
      ]
    }
  ]

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">TC</span>
              </div>
              <span className="font-bold text-lg">El Camino del Trafficker</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Estrategias reales, frameworks y experiencia práctica para dominar el mundo del trafficking digital.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="p-2">
                <Crown className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="font-semibold text-sm">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {link.name}
                      {link.premium && (
                        <Crown className="w-3 h-3 text-amber-500" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © {currentYear} Trafficker.com.mx. Todos los derechos reservados.
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <Link href="/privacidad" className="hover:text-primary transition-colors">
                Privacidad
              </Link>
              <Link href="/terminos" className="hover:text-primary transition-colors">
                Términos
              </Link>
              <Link href="/cookies" className="hover:text-primary transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}