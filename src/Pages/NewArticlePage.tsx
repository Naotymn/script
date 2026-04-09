// Import du hook pour naviguer après la création d’un article
import { useNavigate } from 'react-router-dom'

// Import du formulaire + du type des valeurs du formulaire
import { ArticleForm, type ArticleFormValues } from '../components/ArticleForm'

// Import du contexte pour accéder à addArticle()
import { useArticles } from '../context/ArticlesContext'

export const NewArticlePage = () => {
  // Permet de rediriger l’utilisateur après la création
  const navigate = useNavigate()

  // Récupère la fonction addArticle depuis le contexte
  const { addArticle } = useArticles()

  // Fonction appelée quand le formulaire est soumis
  const handleSubmit = (values: ArticleFormValues) => {
    // Création d’un nouvel article complet
    addArticle({
      ...values, // valeurs du formulaire (title, content, author, category)

      // Génération d’un id unique basé sur le timestamp
      id: Date.now().toString(),

      // Date de création au format ISO
      createdAt: new Date().toISOString()
    })

    // Redirection vers la liste des articles
    navigate('/articles')
  }

  return (
    // Conteneur principal centré
    <div className="max-w-3xl mx-auto py-10 px-4">

      {/* Titre de la page */}
      <h1 className="text-3xl font-bold mb-6">
        Créer un nouvel article
      </h1>

      {/* Formulaire de création d’article */}
      <ArticleForm
        submitLabel="Créer l’article" // Texte du bouton
        onSubmit={handleSubmit}       // Fonction appelée à la validation
      />
    </div>
  )
}
