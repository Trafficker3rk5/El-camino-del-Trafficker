import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create subscription plans
  const blogPlan = await prisma.subscriptionPlan.upsert({
    where: { name: 'Blog' },
    update: {},
    create: {
      name: 'Blog',
      price: 14900, // $149 MXN in cents
      description: 'Acceso ilimitado a todos los artículos del blog'
    }
  })

  const plusPlan = await prisma.subscriptionPlan.upsert({
    where: { name: 'Plus' },
    update: {},
    create: {
      name: 'Plus',
      price: 49000, // $490 MXN in cents
      description: 'Acceso ilimitado al blog + curso + herramientas'
    }
  })

  console.log('Created subscription plans:', { blogPlan, plusPlan })

  // Create sample articles
  const articles = [
    {
      title: 'Guía completa de Facebook Ads para 2024',
      slug: 'guia-facebook-ads-2024',
      excerpt: 'Aprende las estrategias más efectivas para dominar Facebook Ads este año. Desde configuración inicial hasta optimización avanzada.',
      content: `
        <h2>Introducción a Facebook Ads</h2>
        <p>Facebook Ads sigue siendo una de las plataformas más poderosas para el marketing digital en 2024. Con más de 2.9 mil millones de usuarios activos mensuales, ofrece un alcance sin precedentes para las marcas.</p>
        
        <h2>Configuración inicial</h2>
        <p>Antes de lanzar tu primera campaña, es crucial configurar correctamente tu Business Manager y píxel de Facebook. Esto te permitirá realizar un seguimiento preciso de las conversiones y optimizar tus campañas.</p>
        
        <h2>Estrategias de segmentación</h2>
        <p>La segmentación es el corazón de Facebook Ads. Aprende a utilizar audiencias personalizadas, lookalike y de interés para maximizar tu ROI.</p>
        
        <h2>Optimización de campañas</h2>
        <p>Descubre cómo analizar métricas clave, realizar pruebas A/B y ajustar tus pujas para obtener los mejores resultados posibles.</p>
        
        <h2>Conclusión</h2>
        <p>Con estas estrategias, estarás bien equipado para dominar Facebook Ads en 2024 y llevar tus campañas al siguiente nivel.</p>
      `,
      category: 'Publicidad',
      readTime: 12,
      requiredPlan: 'free',
      featured: true,
      published: true,
      tags: JSON.stringify(['facebook ads', 'publicidad', 'redes sociales', 'marketing digital'])
    },
    {
      title: 'Cómo escalar tus campañas de Google Ads',
      slug: 'escalar-campanas-google-ads',
      excerpt: 'Estrategias probadas para llevar tus campañas de Google Ads al siguiente nivel sin perder el control del presupuesto.',
      content: `
        <h2>Escalado inteligente en Google Ads</h2>
        <p>Escalar campañas de Google Ads requiere un enfoque estratégico que equilibre el crecimiento con la rentabilidad.</p>
        
        <h2>Análisis de datos</h2>
        <p>Antes de escalar, analiza tus métricas actuales: CPA, ROAS, CTR y tasas de conversión por segmento.</p>
        
        <h2>Estrategias de escalado</h2>
        <p>Aprende diferentes métodos para escalar: aumento de presupuesto, expansión de palabras clave y nuevos formatos de anuncios.</p>
        
        <h2>Automatización y reglas</h2>
        <p>Implementa reglas automáticas para gestionar pujas y presupuestos de manera eficiente.</p>
      `,
      category: 'SEM',
      readTime: 8,
      requiredPlan: 'blog',
      featured: true,
      published: true,
      tags: JSON.stringify(['google ads', 'sem', 'ppc', 'escalado'])
    },
    {
      title: 'Funnel de conversión: De clic a cliente',
      slug: 'funnel-conversion-clic-cliente',
      excerpt: 'Construye funnels que convierten visitantes en clientes leales usando las técnicas más actuales del marketing digital.',
      content: `
        <h2>Entendiendo los funnels de conversión</h2>
        <p>Un funnel de conversión efectivo guía a tus usuarios desde el descubrimiento hasta la compra de manera natural y persuasiva.</p>
        
        <h2>Etapas del funnel</h2>
        <p>Awareness → Interest → Desire → Action. Cada etapa requiere estrategias y contenidos específicos.</p>
        
        <h2>Optimización por etapa</h2>
        <p>Aprende a optimizar cada etapa del funnel con métricas específicas y tácticas probadas.</p>
        
        <h2>Herramientas y tecnologías</h2>
        <p>Descubre las mejores herramientas para construir y analizar tus funnels de conversión.</p>
      `,
      category: 'Conversiones',
      readTime: 15,
      requiredPlan: 'free',
      featured: true,
      published: true,
      tags: JSON.stringify(['funnel', 'conversiones', 'optimización', 'cRO'])
    },
    {
      title: 'Retargeting avanzado: Técnicas que funcionan',
      slug: 'retargeting-avanzado-tecnicas',
      excerpt: 'Domina el retargeting con estrategias avanzadas que multiplican tus conversiones y maximizan el ROI.',
      content: `
        <h2>El poder del retargeting</h2>
        <p>El retargeting es una de las estrategias más efectivas para recuperar visitantes que no han convertido.</p>
        
        <h2>Segmentación avanzada</h2>
        <p>Aprende a crear audiencias de retargeting basadas en comportamiento, tiempo y nivel de engagement.</p>
        
        <h2>Estrategias por plataforma</h2>
        <p>Diferentes plataformas requieren enfoques distintos. Descubre las mejores prácticas para cada una.</p>
        
        <h2>Creatividades efectivas</h2>
        <p>El diseño y copy de tus anuncios de retargeting son cruciales para el éxito.</p>
      `,
      category: 'Retargeting',
      readTime: 9,
      requiredPlan: 'plus',
      featured: false,
      published: true,
      tags: JSON.stringify(['retargeting', 'remarketing', 'facebook ads', 'google ads'])
    }
  ]

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: article,
      create: article
    })
  }

  console.log('Created sample articles')

  // Create sample courses
  const courses = [
    {
      title: 'Módulo 1: Fundamentos de Facebook Ads',
      slug: 'fundamentos-facebook-ads',
      description: 'Aprende los conceptos básicos y configuración inicial de Facebook Ads',
      content: `
        <h2>Introducción a Facebook Ads</h2>
        <p>En este módulo aprenderás los fundamentos necesarios para empezar a usar Facebook Ads efectivamente.</p>
        
        <h2>Configuración de Business Manager</h2>
        <p>Paso a paso para configurar tu cuenta de Business Manager correctamente.</p>
        
        <h2>Instalación del Píxel</h2>
        <p>Cómo instalar y verificar tu píxel de Facebook para hacer seguimiento de conversiones.</p>
      `,
      duration: 45,
      order: 1,
      published: true
    },
    {
      title: 'Módulo 2: Segmentación Avanzada',
      slug: 'segmentacion-avanzada',
      description: 'Domina las técnicas de segmentación para maximizar tu ROI',
      content: `
        <h2>Tipos de audiencias</h2>
        <p>Conoce los diferentes tipos de audiencias que puedes crear en Facebook.</p>
        
        <h2>Audiencias personalizadas</h2>
        <p>Cómo crear audiencias basadas en datos de tus clientes.</p>
        
        <h2>Audiencias Lookalike</h2>
        <p>Encuentra nuevos clientes similares a tus mejores clientes actuales.</p>
      `,
      duration: 60,
      order: 2,
      published: true
    },
    {
      title: 'Módulo 3: Optimización de Campañas',
      slug: 'optimizacion-campanas',
      description: 'Aprende a optimizar tus campañas para obtener mejores resultados',
      content: `
        <h2>Métricas clave</h2>
        <p>Las métricas más importantes que debes seguir en tus campañas.</p>
        
        <h2>Pruebas A/B</h2>
        <p>Cómo realizar pruebas A/B efectivas para mejorar tus resultados.</p>
        
        <h2>Optimización de pujas</h2>
        <p>Estrategias de puja para diferentes objetivos de campaña.</p>
      `,
      duration: 55,
      order: 3,
      published: true
    }
  ]

  for (const course of courses) {
    await prisma.course.upsert({
      where: { slug: course.slug },
      update: course,
      create: course
    })
  }

  console.log('Created sample courses')

  // Create sample tools
  const tools = [
    {
      name: 'Generador de Anuncios con IA',
      slug: 'generador-anuncios-ia',
      description: 'Crea textos de anuncios efectivos utilizando inteligencia artificial',
      category: 'Generación',
      published: true,
      url: 'https://example.com/ad-generator'
    },
    {
      name: 'Analizador de Competencia',
      slug: 'analizador-competencia',
      description: 'Analiza las estrategias de tus competidores en redes sociales',
      category: 'Análisis',
      published: true,
      url: 'https://example.com/competitor-analysis'
    },
    {
      name: 'Optimizador de Presupuestos',
      slug: 'optimizador-presupuestos',
      description: 'Distribuye tu presupuesto de publicidad de manera inteligente',
      category: 'Optimización',
      published: true,
      url: 'https://example.com/budget-optimizer'
    },
    {
      name: 'Creador de Landing Pages',
      slug: 'creador-landing-pages',
      description: 'Diseña landing pages optimizadas para conversiones',
      category: 'Diseño',
      published: true,
      url: 'https://example.com/landing-builder'
    }
  ]

  for (const tool of tools) {
    await prisma.tool.upsert({
      where: { slug: tool.slug },
      update: tool,
      create: tool
    })
  }

  console.log('Created sample tools')
  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })