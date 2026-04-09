// Import du type Article pour typer les données
import type { Article } from '../types/Article'

// Import du formulaire réutilisable + son type
import { ArticleForm, type ArticleFormValues } from './ArticleForm'

// Définition des props attendues par la modale
interface ModalProps {
  // L’article à modifier (ou null si la modale doit être fermée)
  article: Article | null

  // Fonction pour fermer la modale
  onClose: () => void

  // Fonction pour sauvegarder les modifications
  // Elle reçoit l'id de l'article + les nouvelles données
  onSave: (id: string, data: Partial<Article>) => void
}

// Composant principal de la modale
export const Modal = ({ article, onClose, onSave }: ModalProps) => {
  // Si aucun article n'est sélectionné → on n'affiche rien
  if (!article) return null

  // Fonction appelée quand le formulaire est soumis
  const handleSubmit = (values: ArticleFormValues) => {
    // On envoie les nouvelles valeurs au contexte
    onSave(article.id, values)

    // On ferme la modale après sauvegarde
    onClose()
  }

  return (
    // Fond sombre semi-transparent (overlay)
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

      {/* Contenu de la modale */}
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">

        {/* Titre */}
        <h2 className="text-2xl font-bold mb-4">Modifier l’article</h2>

        {/* Formulaire pré-rempli avec les valeurs de l’article */}
        <ArticleForm
          initialValues={{
            title: article.title,
            content: article.content,
            author: article.author,
            category: article.category
          }}
          submitLabel="Enregistrer"
          onSubmit={handleSubmit}
        />

        {/* Bouton pour fermer la modale */}
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-200 transition"
        >
          Fermer
        </button>
      </div>
    </div>
  )
}
