import { defineStore } from 'pinia'
import type { User } from '../types'

interface UserState {
  users: User[]
  currentId: string | null
}

const normalizeEmail = (email: string) => email.trim().toLowerCase()

async function passwordHash(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: 100000,
      hash: 'SHA-256'
    },
    key,
    256
  )
  return Array.from(new Uint8Array(bits), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('')
}

export const useUserStore = defineStore('lab7-user', {
  state: (): UserState => ({ users: [], currentId: null }),
  getters: {
    currentUser: (state) =>
      state.users.find((user) => user.id === state.currentId)
  },
  actions: {
    async register(email: string, password: string, confirmation: string) {
      email = normalizeEmail(email)
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return 'Введите корректный email'
      if (!password) return 'Введите пароль'
      if (password !== confirmation) return 'Пароли не совпадают'
      if (this.users.some((user) => user.email === email))
        return 'Этот email уже зарегистрирован'

      const salt = crypto.randomUUID()
      const hash = await passwordHash(password, salt)
      if (this.users.some((user) => user.email === email))
        return 'Этот email уже зарегистрирован'
      this.users.push({ id: crypto.randomUUID(), email, salt, hash })
      return ''
    },
    async login(email: string, password: string) {
      const account = this.users.find(
        (user) => user.email === normalizeEmail(email)
      )
      if (
        !account ||
        account.hash !== (await passwordHash(password, account.salt))
      ) {
        return 'Неверный email или пароль'
      }

      this.currentId = account.id
      return ''
    },
    logout() {
      this.currentId = null
    }
  },
  persist: true
})
