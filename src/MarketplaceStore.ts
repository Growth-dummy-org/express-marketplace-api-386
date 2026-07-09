// Node/Express + TypeScript marketplace API (build variant 5)

export interface Marketplace {
  id: number
  name: string
  archived?: string
}

const items: Marketplace[] = []
let seq = 0

export function all(): Marketplace[] {
  return items
}

export function add(name: string): Marketplace {
  const item: Marketplace = { id: ++seq, name }
  items.push(item)
  return item
}
