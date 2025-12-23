import { db } from '@/lib/db'
import { Article, SubscriptionPlan } from '@prisma/client'

export type ArticleWithPlan = Article & {
  requiredPlan?: SubscriptionPlan | null
}

export interface BlogData {
  featuredArticles: ArticleWithPlan[]
  recentArticles: ArticleWithPlan[]
  categories: string[]
}

export async function getBlogData(): Promise<BlogData> {
  const featuredArticles = await db.article.findMany({
    where: {
      published: true,
      featured: true,
      requiredPlan: { in: ['free', null] }
    },
    orderBy: { createdAt: 'desc' },
    take: 3
  })

  const recentArticles = await db.article.findMany({
    where: {
      published: true,
      requiredPlan: { in: ['free', null] }
    },
    orderBy: { createdAt: 'desc' },
    take: 6
  })

  const categories = await db.article.findMany({
    where: { published: true, category: { not: null } },
    select: { category: true },
    distinct: ['category']
  })

  return {
    featuredArticles,
    recentArticles,
    categories: categories.map(c => c.category).filter(Boolean) as string[]
  }
}

export async function getArticleBySlug(slug: string): Promise<ArticleWithPlan | null> {
  return await db.article.findUnique({
    where: { slug, published: true }
  })
}

export async function getArticlesByCategory(category: string): Promise<ArticleWithPlan[]> {
  return await db.article.findMany({
    where: { 
      published: true, 
      category,
      requiredPlan: { in: ['free', null] }
    },
    orderBy: { createdAt: 'desc' }
  })
}

export async function getUserReadingProgress(userId: string): Promise<{ articleId: string; percentage: number }[]> {
  const readings = await db.articleReading.findMany({
    where: { userId },
    select: { articleId: true, percentage: true }
  })
  return readings
}

export async function trackArticleReading(userId: string, articleId: string, percentage: number): Promise<void> {
  await db.articleReading.upsert({
    where: { userId_articleId: { userId, articleId } },
    update: { percentage, readAt: new Date() },
    create: { userId, articleId, percentage }
  })
}