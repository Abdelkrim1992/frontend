<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

interface Todo {
  id: number
  text: string
  completed: boolean
}

const todos = ref<Todo[]>([])
const newTodo = ref('')

function addTodo() {
  const text = newTodo.value.trim()
  if (text) {
    todos.value.push({
      id: Date.now(),
      text,
      completed: false,
    })
    newTodo.value = ''
  }
}

function toggleTodo(id: number) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.completed = !todo.completed
}

function deleteTodo(id: number) {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-muted px-4 py-12">
    <Card class="w-full max-w-xl shadow-lg">
      <CardHeader>
        <CardTitle class="text-2xl text-center">My Todo List</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex gap-2">
          <Input v-model="newTodo" placeholder="Add a new task..." @keyup.enter="addTodo" />
          <Button @click="addTodo">Add</Button>
        </div>

        <div v-if="todos.length" class="space-y-2">
          <div
            v-for="todo in todos"
            :key="todo.id"
            class="flex items-center justify-between p-3 border rounded-lg bg-background"
          >
            <div class="flex items-center gap-2">
              <Checkbox :model-value="todo.completed" @update:model-value="() => toggleTodo(todo.id)" />
              <span :class="{ 'line-through text-muted-foreground': todo.completed }">
                {{ todo.text }}
              </span>
            </div>
            <Button variant="ghost" size="sm" @click="deleteTodo(todo.id)">Delete</Button>
          </div>
        </div>

        <p v-else class="text-center text-muted-foreground">No tasks yet.</p>
      </CardContent>
    </Card>
  </div>
</template>
