import { Link } from 'react-router-dom'

export const HomePage = () => {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="text-center py-20 bg-blue-600 text-white px-4">
        <p className="text-xl md:text-2xl mb-8">
          Gérez vos articles, partagez vos idées, tout en local.
        </p>

        <div className="flex justify-center gap-6 mt-6">
</div>
    <section className="max-w-4xl mx-auto mt-12 px-4">
  <h2 className="text-2xl font-bold mb-6 text-center">Fonctionnalités principales</h2>

  <div className="grid md:grid-cols-3 gap-8 text-center">
    <div>
      <h3 className="font-semibold text-lg mb-2">Gestion des articles</h3>
      <p className="text-gray-600">Créez, modifiez et supprimez facilement vos articles.</p>
    </div>

    <div>
      <h3 className="font-semibold text-lg mb-2">Stockage local</h3>
      <p className="text-gray-600">Vos données sont enregistrées dans votre navigateur.</p>
    </div>

    <div>
      <h3 className="font-semibold text-lg mb-2">Catégories & filtres</h3>
      <p className="text-gray-600">Organisez vos articles et retrouvez-les facilement.</p>
    </div>
  </div>
</section>
</section>

    </div>
  )
}
