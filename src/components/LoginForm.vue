<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()

const data = ref({
  password: '',
  email: '',
})

const router = useRouter();
const isLoading = ref(false)
const errors = ref<any>(null)

const login = async () => {
  isLoading.value = true
  errors.value = null

  try {
    await authStore.login(data.value)
  } catch (err: any) {
    if (err?.response?.data?.errors) {
      errors.value = err.response.data.errors
    } else {
      errors.value = { general: err.message || 'An error occurred.' }
    }
  } finally {
    isLoading.value = false
  }

  router.push({
    name: 'TodoList',
  })
}
</script>

<template>
  <div >
    <Card>
      <CardHeader class="text-center">
        <CardDescription>
          Login with your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="login">
          <div class="grid gap-6">
            <div class="grid gap-6">
              <div class="grid gap-3">
                <Label for="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  v-model="data.email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div class="grid gap-3">
                <div class="flex items-center">
                  <Label for="password">Password</Label>
                  <a
                    href="#"
                    class="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required v-model="data.password"/>
              </div>
              <Button type="submit" class="w-full"> Login </Button>
            </div>
            <div class="text-center text-sm">
              Don't have an account?
              <a href="#" class="underline underline-offset-4"> Sign up </a>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
