<!-- Vista de inicio de sesión de Power Supply Monitor -->
<template>
  <!-- Tarjeta principal del formulario de acceso -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
    <!-- Encabezado con título y subtítulo de bienvenida -->
    <header class="mb-6">
      <h1 class="text-xl font-semibold text-slate-100">
        Iniciar sesión
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Accede al panel de monitoreo de suministro eléctrico
      </p>
    </header>

    <!-- Mensaje de alerta cuando falla la autenticación -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Formulario de ingreso con correo electrónico y contraseña -->
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <!-- Campo de correo electrónico del usuario -->
      <div>
        <label for="login-email" class="block text-xs font-medium text-slate-300">
          Correo electrónico
        </label>
        <input
          id="login-email"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          placeholder="usuario@dominio.com"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Campo de contraseña del usuario -->
      <div>
        <div class="flex items-center justify-between">
          <label for="login-password" class="block text-xs font-medium text-slate-300">
            Contraseña
          </label>
          <!-- Enlace hacia la recuperación de contraseña -->
          <button
            type="button"
            class="text-xs text-amber-400 hover:text-amber-300"
            @click="$emit('go-recovery')"
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>
        <input
          id="login-password"
          v-model="password"
          type="password"
          required
          autocomplete="current-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón de envío del formulario -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Ingresando..." : "Entrar" }}
      </button>
    </form>

    <!-- Pie de tarjeta con enlace hacia el registro de nueva cuenta -->
    <footer class="mt-6 border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
      ¿No tienes una cuenta?
      <button
        type="button"
        class="font-medium text-amber-400 hover:text-amber-300"
        @click="$emit('go-register')"
      >
        Regístrate aquí
      </button>
    </footer>
  </section>
</template>

<script lang="ts">
import { LoginViewLogic } from "./LoginView.ts";

export default LoginViewLogic;
</script>
