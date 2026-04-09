// Import des hooks React Router
import { useParams, Link } from 'react-router-dom'

// Import du contexte pour accéder aux articles
import { useArticles } from '../context/ArticlesContext'

export const ArticleDetailPage = () => {
  // Récupère l'id présent dans l'URL (ex: /articles/123)
  const { id } = useParams()

  // Récupère la liste des articles depuis le contexte
  const { articles } = useArticles()

  // Recherche de l'article correspondant à l'id
  const article = articles.find(a => a.id === id)

  // Si aucun article trouvé → message d'erreur
  if (!article) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Article introuvable</h2>
        <p className="text-gray-600 mb-6">
          L’article que vous cherchez n’existe pas ou a été supprimé.
        </p>

        {/* Bouton pour revenir à la liste */}
        <Link
          to="/articles"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
        >
          Retour aux articles
        </Link>
      </div>
    )
  }

  // Si l’article existe → affichage détaillé
  return (
    <div className="max-w-3xl mx-auto py-10 px-4">

      {/* Titre */}
      <h1 className="text-4xl font-bold mb-4">{article.title}</h1>

      {/* Infos auteur + catégorie */}
      <div className="text-gray-600 mb-4">
        <p>
          Auteur : <span className="font-medium">{article.author}</span>
        </p>
        <p>
          Catégorie : <span className="font-medium">{article.category}</span>
        </p>
        <p className="text-sm mt-1">
          Publié le : {new Date(article.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Contenu */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <p className="leading-relaxed whitespace-pre-line">
          {article.content}
        </p>
      </div>

      {/* Bouton retour */}
      <Link
        to="/articles"
        className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition"
      >
        ← Retour aux articles
      </Link>
    </div>
  )
}
