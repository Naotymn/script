import { useState } from 'react'
import { useArticles } from '../context/ArticlesContext'
import { ArticleCard } from '../components/ArticleCard'

export const ArticleList = () => {
  const { articles, deleteArticle, updateArticle } = useArticles()

  // États pour les filtres
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  // Filtrage + tri
  const filteredArticles = articles
    .filter(article => {
      const text = search.toLowerCase()
      return (
        article.title.toLowerCase().includes(text) ||
        article.author.toLowerCase().includes(text)
      )
    })
    .filter(article => {
      if (!category) return true
      return article.category.toLowerCase() === category.toLowerCase()
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB
    })

  return (
    <div className="space-y-8">

      {/* Filtres */}
      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-semibold mb-4">Filtres</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Recherche */}
          <input
            type="text"
            placeholder="Rechercher par titre ou auteur..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />

          {/* Catégorie */}
          <input
            type="text"
            placeholder="Filtrer par catégorie..."
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />

          {/* Tri */}
          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value as 'asc' | 'desc')}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="desc">Du plus récent au plus ancien</option>
            <option value="asc">Du plus ancien au plus récent</option>
          </select>
        </div>
      </div>

      {/* Liste des articles */}
      {filteredArticles.length === 0 ? (
        <p className="text-gray-500 text-center">Aucun article trouvé.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              onEdit={(updated) =>
                updateArticle(article.id, updated)
              }
              onDelete={deleteArticle}
            />
          ))}
        </div>
      )}
    </div>
  )
}
