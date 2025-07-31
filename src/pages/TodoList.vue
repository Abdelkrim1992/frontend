<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import { useTodoStore } from '@/stores/todoStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { echo } from '@/main'
import { toast } from 'vue-sonner'

const authStore = useAuthStore()
const todoStore = useTodoStore()
const router = useRouter()

const newTodo = ref({
  text: '',
  completed: false
})

const addTodo = async () => {
  try {
    await todoStore.createTodo(newTodo.value)
    await todoStore.fetchTodos()
    newTodo.value.text = ''
    newTodo.value.completed = false
    console.log('todo added')
  } catch (error) {
    console.error('Failed to add todo', error)
  }

  // toast('Todo Added', {
  //   description: newTodo.value.text || 'Your task was added',
  //   action: {
  //     label: 'Undo',
  //     onClick: () => console.log('Undo'),
  //   },
  // })
}

const updateTodo = async (todo: any) => {
  try {
    await todoStore.updateTodo(todo)
    console.log('Updated successfully')
  } catch (error) {
    console.error('Failed to update todo', error)
  }
}


const deleteTodo = async (id: number) => {
  try {
    await todoStore.deleteTodo(id)
    console.log('Deleted successfully')
    router.push('/')
  } catch (error) {
    console.error('Failed to delete todo', error)
  }

  // toast('Todo Deleted', {
  //   description: newTodo.value.text || 'Your task was deleted',
  //   action: {
  //     label: 'Undo',
  //     onClick: () => console.log('Undo'),
  //   },
  // })
}

const todos = computed(() => todoStore.todos)

const notifications = ref<{ action: string; text: string }[]>([])

onMounted(async () => {
  const token = localStorage.getItem('token')
  if (token) {
    await todoStore.fetchTodos()
  } else {
    todoStore.todos = []
  }

  
  echo.channel('todos')
  .listen('TodoEvent', (event: any) => {
    notifications.value.unshift({
      action: event.action,
      text: event.todo.text ?? 'No content'
    });

    toast(`${event.action} todo`, {
      description: event.todo.text,
    });
  });

})

</script>


<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-muted px-4 py-12 space-y-6">

    <!-- Header / Auth Area -->
    <div class="text-center space-y-2">
      <div v-if="authStore.isAuthenticated" class="flex gap-4 justify-center">
        <Button variant="outline" @click="authStore.logout">Logout</Button>

        <DropdownMenu>
  <DropdownMenuTrigger as-child>
    <Button variant="default">🔔 Notifications</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent class="w-80 max-h-60 overflow-auto">
    <div v-if="notifications.length" class="p-2 space-y-2">
      <div v-for="(notif, index) in notifications" :key="index" class="text-sm">
        <strong class="capitalize">{{ notif.action }}</strong>: {{ notif.text }}
      </div>
    </div>
    <div v-else class="p-2 text-muted-foreground">No notifications</div>
  </DropdownMenuContent>
</DropdownMenu>


      </div>
      <div v-else class="flex gap-4 justify-center">
        <Button variant="outline" @click="router.push('/login')">Login</Button>
        <Button variant="default" @click="router.push('/register')">Register</Button>
      </div>
    </div>

    <!-- ✅ Todo List -->
    <Card class="w-full max-w-xl shadow-lg">
      <CardHeader>
        <CardTitle class="text-2xl text-center">My Todo List</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex gap-2">
          <Input v-model="newTodo.text" placeholder="Add a new task..." @keyup.enter="addTodo" />
          <Button @click="addTodo"> Add </Button>

        </div>

        <div v-if="todos.length" class="space-y-2">
  <div
    v-for="item in todos"
    :key="item.id"
    class="flex items-center justify-between p-3 border rounded-lg bg-background"
  >
    <div class="flex items-center gap-2">
      <Checkbox :model-value="item.completed" @update:model-value="() => updateTodo({ ...item, completed: !item.completed })" />
      <span :class="{ 'line-through text-muted-foreground': item.completed }">
        {{ item?.text }}
      </span>
    </div>
    <Button variant="ghost" size="sm" @click="deleteTodo(item.id)">Delete</Button>
  </div>
</div>


        <p v-else class="text-center text-muted-foreground">No tasks yet.</p>
      </CardContent>
    </Card>
  </div>
</template>

