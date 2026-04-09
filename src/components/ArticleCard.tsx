// Import du type Article pour typer les props
import type { Article } from '../types/Article'

// Définition des props attendues par ArticleCard
interface ArticleCardProps {
  article: Article

  // Fonction appelée quand on veut modifier l’article
  // Elle envoie l’article complet à ArticleList pour ouvrir la modale
  onEdit: (article: Article) => void

  // Fonction pour supprimer l’article
  onDelete: (id: string) => void
}

// Composant ArticleCard
export const ArticleCard = ({ article, onEdit, onDelete }: ArticleCardProps) => {
  return (
    // Carte contenant l’article
    <div className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition">

      {/* Titre de l’article */}
      <h3 className="text-xl font-bold mb-2">{article.title}</h3>

      {/* Auteur */}
      <p className="text-sm text-gray-600 mb-1">
        Auteur : <span className="font-medium">{article.author}</span>
      </p>

      {/* Catégorie */}
      <p className="text-sm text-gray-600 mb-1">
        Catégorie : <span className="font-medium">{article.category}</span>
      </p>

      {/* Date de création */}
      <p className="text-xs text-gray-500 mb-4">
        Publié le : {new Date(article.createdAt).toLocaleDateString()}
      </p>

      {/* Boutons d’action */}
      <div className="flex gap-3">

        {/* Bouton modifier → ouvre la modale */}
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
          onClick={() => onEdit(article)}
        >
          Modifier
        </button>

        {/* Bouton supprimer */}
        <button
          onClick={() => onDelete(article.id)}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500 transition"
        >
          Supprimer
        </button>

      </div>
    </div>
  )
}
