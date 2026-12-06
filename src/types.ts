export interface Todo {
  id: string
  userId: string
  title: string
  done: boolean
}

export interface User {
  id: string
  email: string
  salt: string
  hash: string
}
