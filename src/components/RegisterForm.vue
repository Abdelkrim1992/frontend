<script setup>
import { cn } from "@/lib/utils";
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const props = defineProps({
  class: { type: null, required: false },
});
</script>

<template>
  <div >
    <Card>
      <CardHeader class="text-center">
        <CardDescription>
          Sign Up your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div class="grid gap-6">
            <div class="grid gap-6">
                <div class="grid gap-3">
                <Label for="name">Full Name</Label>
                <Input
                  id="name"
                  type="name"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div class="grid gap-3">
                <Label for="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div class="grid gap-3">
                <Label for="phone">Phone</Label>
                <Input
                  id="phone"
                  type="text"
                  placeholder="Your Phone Number"
                  required
                />
              </div>
              <div class="grid gap-3">
                <Label for="address">Address</Label>
                <Input
                  id="address"
                  type="text"
                  placeholder="Your Address"
                  required
                />
              </div>
              <div class="grid gap-3">
                <div class="flex items-center">
                  <Label for="password">Password</Label>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" class="w-full"> Sign Up </Button>
            </div>
            <div class="text-center text-sm">
              Do you have an account?
              <a href="#" class="underline underline-offset-4"> Login </a>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
