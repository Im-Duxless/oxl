'use client'

import { create } from 'zustand'
import { initialMessages } from '@/data/messages'
import type { Message } from '@/types'

type MessageState = {
  messages: Message[]
  addMessage: (message: Omit<Message, 'id' | 'read' | 'createdAt'>) => void
  toggleRead: (id: number) => void
  deleteMessage: (id: number) => void
}

export const useMessageStore = create<MessageState>((set) => ({
  messages: initialMessages,
  addMessage: (message) =>
    set((state) => ({
      messages: [
        { ...message, id: Date.now(), read: false, createdAt: new Date().toISOString().slice(0, 10) },
        ...state.messages
      ]
    })),
  toggleRead: (id) =>
    set((state) => ({
      messages: state.messages.map((item) => (item.id === id ? { ...item, read: !item.read } : item))
    })),
  deleteMessage: (id) => set((state) => ({ messages: state.messages.filter((item) => item.id !== id) }))
}))
