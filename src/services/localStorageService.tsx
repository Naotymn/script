// Service générique pour gérer le localStorage proprement

export const localStorageService = {
  get<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(key)
      if (!item) return fallback
      return JSON.parse(item) as T
    } catch (error) {
      console.error('Erreur lors de la lecture du localStorage :', error)
      return fallback
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Erreur lors de l’écriture dans le localStorage :', error)
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Erreur lors de la suppression du localStorage :', error)
    }
  }
}
