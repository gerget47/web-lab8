import { defineStore } from 'pinia'
import { useUserStore } from './user'
import type { Todo } from '../types'

export const useTodoStore = defineStore('lab7-todo', {
  state: (): { tasks: Todo[] } => ({ tasks: [] }),
  getters: {
    ownTasks(state) {
      const user = useUserStore().currentUser
      return user ? state.tasks.filter((task) => task.userId === user.id) : []
    }
  },
  actions: {
    save(title: string, id: string | null = null) {
      const user = useUserStore().currentUser
      if (!user || !title.trim()) return

      if (id === null) {
        this.tasks.push({
          id: crypto.randomUUID(),
          userId: user.id,
          title: title.trim(),
          done: false
        })
      } else {
        const task = this.ownTasks.find((item) => item.id === id)
        if (task) task.title = title.trim()
      }
    },
    toggle(id: string) {
      const task = this.ownTasks.find((item) => item.id === id)
      if (task) task.done = !task.done
    },
    remove(id: string) {
      const task = this.ownTasks.find((item) => item.id === id)
      if (task) this.tasks = this.tasks.filter((item) => item.id !== id)
    }
  },
  persist: true
})
