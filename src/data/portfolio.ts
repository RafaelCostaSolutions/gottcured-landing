import portfolio from '../../data/portfolio.json'

export type Family = {
  id: string
  name: string
  fullName: string
  area: string
  description: string
  image?: string
}

export const families: Family[] = portfolio