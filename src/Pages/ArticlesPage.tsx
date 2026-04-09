// Import du composant ArticleList qui gère l'affichage + filtres + modale
import { ArticleList } from '../components/ArticleList'

export const ArticlesPage = () => {
  return (
    // Conteneur principal centré avec marges
    <div className="max-w-5xl mx-auto py-10 px-4">

      {/* Titre de la page */}
      <h1 className="text-3xl font-bold mb-6">
        Tous les articles
      </h1>

      {/* Liste des articles (filtres + cartes + modale) */}
      <ArticleList />
    </div>
  )
}
