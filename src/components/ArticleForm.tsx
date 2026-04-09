// Import de FormEvent pour typer l'événement de soumission
import { useState, type FormEvent } from 'react'

// Interface représentant les valeurs du formulaire
export interface ArticleFormValues {
  title: string
  content: string
  author: string
  category: string
}

// Props acceptées par le composant ArticleForm
interface ArticleFormProps {
  // Valeurs initiales (utilisé pour la modale d'édition)
  initialValues?: ArticleFormValues

  // Fonction appelée quand le formulaire est validé
  onSubmit: (values: ArticleFormValues) => void

  // Texte du bouton (par défaut : "Créer l’article")
  submitLabel?: string
}

// Composant principal du formulaire
export const ArticleForm = ({
  initialValues,
  onSubmit,
  submitLabel = 'Créer l’article'
}: ArticleFormProps) => {

  // État contenant les valeurs du formulaire
  // Si initialValues existe → on les utilise (édition)
  // Sinon → valeurs vides (création)
  const [values, setValues] = useState<ArticleFormValues>(
    initialValues ?? {
      title: '',
      content: '',
      author: '',
      category: ''
    }
  )

  // État contenant les erreurs de validation
  // Exemple : { title: "Le titre est obligatoire." }
  const [errors, setErrors] = useState<
    Partial<Record<keyof ArticleFormValues, string>>
  >({})

  // Fonction appelée à chaque changement dans un champ
  const handleChange = (field: keyof ArticleFormValues, value: string) => {
    // Mise à jour de la valeur du champ
    setValues(prev => ({ ...prev, [field]: value }))

    // Efface l’erreur du champ modifié
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  // Fonction de validation du formulaire
  const validate = () => {
    const newErrors: typeof errors = {}

    // Vérifie chaque champ obligatoire
    if (!values.title.trim()) newErrors.title = 'Le titre est obligatoire.'
    if (!values.content.trim()) newErrors.content = 'Le contenu est obligatoire.'
    if (!values.author.trim()) newErrors.author = 'L’auteur est obligatoire.'
    if (!values.category.trim()) newErrors.category = 'La catégorie est obligatoire.'

    // Met à jour les erreurs
    setErrors(newErrors)

    // Retourne true si aucune erreur
    return Object.keys(newErrors).length === 0
  }

  // Fonction appelée lors de la soumission du formulaire
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault() // Empêche le rechargement de la page

    // Si la validation échoue → on arrête
    if (!validate()) return

    // Sinon → on envoie les valeurs au parent
    onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Champ : Titre */}
      <div>
        <label className="block font-medium mb-1">Titre *</label>
        <input
          type="text"
          value={values.title}
          onChange={e => handleChange('title', e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        {/* Affichage de l’erreur si elle existe */}
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
      </div>

      {/* Champ : Catégorie */}
      <div>
        <label className="block font-medium mb-1">Catégorie *</label>
        <input
          type="text"
          value={values.category}
          onChange={e => handleChange('category', e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
      </div>

      {/* Champ : Auteur */}
      <div>
        <label className="block font-medium mb-1">Auteur *</label>
        <input
          type="text"
          value={values.author}
          onChange={e => handleChange('author', e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        {errors.author && <p className="text-red-500 text-sm">{errors.author}</p>}
      </div>

      {/* Champ : Contenu */}
      <div>
        <label className="block font-medium mb-1">Contenu *</label>
        <textarea
          value={values.content}
          onChange={e => handleChange('content', e.target.value)}
          className="w-full border rounded px-3 py-2 h-32"
        />
        {errors.content && <p className="text-red-500 text-sm">{errors.content}</p>}
      </div>

      {/* Bouton de validation */}
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500 transition-colors"
      >
        {submitLabel}
      </button>
    </form>
  )
}
