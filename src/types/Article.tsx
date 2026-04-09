export interface Article {
  id: string
  title: string
  content: string
  author: string
  category: string
  createdAt: string // format ISO, idéal pour localStorage
}
export interface FilterOptions {
  searchTerm: string
  category: string
  sortBy: SortBy
  sortOrder: SortOrder
}

export type SortOrder = 'asc' | 'desc'

export type SortBy = 'title' | 'date'
