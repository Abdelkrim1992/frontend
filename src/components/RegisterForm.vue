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
  name: '',
  email: '',
  phone: '',
  address: '',
  password: '',
  password_confirmation: ''
})

const router = useRouter();
const isLoading = ref(false)
const errors = ref<any>(null)

const register = async () => {
  isLoading.value = true
  errors.value = null

  try {
    await authStore.register(data.value)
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
  <div class="w-full min-h-screen flex items-center justify-center px-4">
    <Card class="w-full max-w-md">
      <CardHeader class="text-center">
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>Create your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="register" class="grid gap-6">
          <div class="grid gap-3">
            <Label for="name">Full Name</Label>
            <Input id="name" v-model="data.name" required />
            <p v-if="errors?.name" class="text-sm text-red-500">{{ errors.name[0] }}</p>
          </div>

          <div class="grid gap-3">
            <Label for="email">Email</Label>
            <Input id="email" type="email" v-model="data.email" required />
            <p v-if="errors?.email" class="text-sm text-red-500">{{ errors.email[0] }}</p>
          </div>

          <div class="grid gap-3">
            <Label for="phone">Phone</Label>
            <Input id="phone" v-model="data.phone" />
            <p v-if="errors?.phone" class="text-sm text-red-500">{{ errors.phone[0] }}</p>
          </div>

          <div class="grid gap-3">
            <Label for="address">Address</Label>
            <Input id="address" v-model="data.address" />
            <p v-if="errors?.address" class="text-sm text-red-500">{{ errors.address[0] }}</p>
          </div>

          <div class="grid gap-3">
            <Label for="password">Password</Label>
            <Input id="password" type="password" v-model="data.password" required />
            <p v-if="errors?.password" class="text-sm text-red-500">{{ errors.password[0] }}</p>
          </div>

          <div class="grid gap-3">
            <Label for="password_confirmation">Confirm Password</Label>
            <Input id="password_confirmation" type="password" v-model="data.password_confirmation" required />
          </div>

          <Button type="submit" class="w-full" :disabled="isLoading">
            {{ isLoading ? 'Registering...' : 'Sign Up' }}
          </Button>

          <p v-if="errors?.general" class="text-sm text-red-500 text-center">
            {{ errors.general }}
          </p>

          <div class="text-center text-sm">
            Already have an account?
            <a href="/login" class="underline underline-offset-4">Login</a>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
