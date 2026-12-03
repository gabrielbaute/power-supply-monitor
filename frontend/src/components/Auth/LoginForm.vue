<!-- Formulario reutilizable de inicio de sesión -->
<template>
  <!-- Contenedor con alertas, campos de acceso y enlaces auxiliares -->
  <div>
    <!-- Alerta de error cuando falla la autenticación -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Formulario de ingreso con correo electrónico y contraseña -->
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <!-- Campo de correo electrónico -->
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

      <!-- Campo de contraseña y acceso a recuperación -->
      <div>
        <div class="flex items-center justify-between">
          <label for="login-password" class="block text-xs font-medium text-slate-300">
            Contraseña
          </label>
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

      <!-- Botón de envío -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Ingresando..." : "Entrar" }}
      </button>
    </form>

    <!-- Pie con enlace al registro -->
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
  </div>
</template>

<script lang="ts">
import { LoginFormLogic } from "./LoginForm.ts";

export default LoginFormLogic;
</script>
