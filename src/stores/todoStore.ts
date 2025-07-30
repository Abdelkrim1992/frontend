// stores/todoStore.ts
import { defineStore } from "pinia"
import axiosClient from "@/axios"

export const useTodoStore = defineStore("todo", {
  state: () => ({
    todos: [] as any[],
  }),

  actions: {
    async fetchTodos() {
      const response = await axiosClient.get("/todos")
      this.todos = response.data
    },

    async createTodo(todo: any) {
      const response = await axiosClient.post("/todos", todo)
      const newTodo = response.data
      this.todos.push(newTodo) 
      return newTodo 
    },

    async updateTodo(todo: any) {
      const response = await axiosClient.put(`/todos/${todo.id}`, todo)
      const index = this.todos.findIndex((t) => t.id === todo.id)
      if (index !== -1) this.todos[index] = response.data
    },

    async deleteTodo(id: number) {
      await axiosClient.delete(`/todos/${id}`)
      this.todos = this.todos.filter((t) => t.id !== id)
    },
  },
})
