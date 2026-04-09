import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Article } from '../types/Article'
import { localStorageService } from '../services/localStorageService'

interface ArticlesContextType {
  articles: Article[]
  addArticle: (article: Article) => void
  updateArticle: (id: string, data: Partial<Article>) => void
  deleteArticle: (id: string) => void
}

const ArticlesContext = createContext<ArticlesContextType | undefined>(undefined)

export const ArticlesProvider = ({ children }: { children: ReactNode }) => {
  // Charger les articles depuis le localStorage
  const [articles, setArticles] = useState<Article[]>(
    localStorageService.get<Article[]>('articles', [])
  )

  // Sauvegarder automatiquement à chaque changement
  useEffect(() => {
    localStorageService.set('articles', articles)
  }, [articles])

  // Ajouter un article
  const addArticle = (article: Article) => {
    setArticles(prev => [article, ...prev])
  }

  // Modifier un article
  const updateArticle = (id: string, data: Partial<Article>) => {
    setArticles(prev =>
      prev.map(article =>
        article.id === id ? { ...article, ...data } : article
      )
    )
  }

  // Supprimer un article
  const deleteArticle = (id: string) => {
    setArticles(prev => prev.filter(article => article.id !== id))
  }

  return (
    <ArticlesContext.Provider
      value={{ articles, addArticle, updateArticle, deleteArticle }}
    >
      {children}
    </ArticlesContext.Provider>
  )
}

export const useArticles = () => {
  const context = useContext(ArticlesContext)
  if (!context) {
    throw new Error('useArticles must be used inside <ArticlesProvider>')
  }
  return context
}
