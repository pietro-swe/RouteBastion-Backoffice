<script setup lang="ts">
  import { Form, type FormSubmitEvent } from '@primevue/forms';
  import { zodResolver } from '@primevue/forms/resolvers/zod';
  import Button from 'primevue/button';
  import InputText from 'primevue/inputtext';
  import Message from 'primevue/message';
  import { ref } from 'vue';
  import { useToast } from 'primevue/usetoast';
  import { z } from 'zod';
  import { useAuthStore } from '@/stores/auth';
  import { useRouter } from 'vue-router';
  import { RoutePaths } from '@/shared/enums';

  const toast = useToast();
  const router = useRouter();

  const auth = useAuthStore();

  const initialValues = ref({
    username: '',
  });

  const schema = z.object({
    username: z.string().min(1, { message: 'Username is required' }),
    password: z.string().min(1, { message: 'Password is required' }),
  });

  type LoginSchema = z.infer<typeof schema>;

  const resolver = zodResolver(schema);

  const onFormSubmit = ({ valid, values }: FormSubmitEvent) => {
    const data = values as LoginSchema;

    if (valid) {
      const [error] = auth.login(data);

      if (error) {
        toast.add({ severity: 'error', summary: error.message, life: 2500 });
        return;
      }

      toast.add({ severity: 'success', summary: 'Login successful', life: 2500 });
      router.push({ path: RoutePaths.Dashboard });
    } else {
      toast.add({
        severity: 'error',
        summary: 'Please fix the errors in the form and try again',
        life: 2500,
      });
    }
  };
</script>

<template>
  <main class="flex min-h-screen w-full flex-col items-center justify-center">
    <div class="flex h-96 flex-row items-center justify-center">
      <div
        class="flex h-full flex-col items-center justify-center gap-8 rounded-tl-lg rounded-bl-lg bg-blue-800 p-32 shadow-lg"
      >
        <Form
          v-slot="$form"
          :initialValues
          :resolver
          @submit="onFormSubmit"
          class="flex w-full flex-col gap-4 sm:w-56"
        >
          <div class="flex flex-col gap-1">
            <InputText
              name="username"
              type="text"
              autocomplete="username"
              placeholder="Username"
              fluid
            />
            <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">
              {{ $form.username.error?.message }}
            </Message>
          </div>

          <div class="flex flex-col gap-1">
            <InputText
              name="password"
              type="password"
              autocomplete="current-password"
              placeholder="Password"
              fluid
            />
            <Message v-if="$form.password?.invalid" severity="error" size="small" variant="simple">
              {{ $form.password.error?.message }}
            </Message>
          </div>

          <Button type="submit" severity="secondary" label="Submit" />
        </Form>
      </div>

      <div
        class="flex h-full max-w-80 flex-col items-center justify-center gap-8 rounded-tr-lg rounded-br-lg bg-blue-800 p-32 text-center shadow-lg"
      >
        <h1 class="text-2xl">Welcome to RouteBastion BackOffice</h1>

        <p class="text-xl">Please log in to continue.</p>
      </div>
    </div>
  </main>
</template>
