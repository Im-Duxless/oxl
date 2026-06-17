export type AdStatus = 'active' | 'moderation' | 'archived'

export type UserRole = 'admin' | 'user'

export type Ad = {
  id: number
  title: string
  category: string
  price: number
  city: string
  status: AdStatus
  description: string
  seller: string
  phone: string
  badge: string
  imageTone: string
  imageUrl?: string
  ownerId: string
  createdAt: string
}

export type Category = {
  id: number
  name: string
  icon: string
  count: number
  color: string
}

export type User = {
  id: number
  name: string
  email: string
  role: 'admin' | 'seller' | 'buyer'
  status: 'online' | 'offline'
}

export type Message = {
  id: number
  name: string
  email: string
  text: string
  read: boolean
  createdAt: string
}
