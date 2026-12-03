<!-- Formulario reutilizable de registro de nueva cuenta -->
<template>
  <!-- Contenedor con alertas de estado, campos de registro y enlace a login -->
  <div>
    <!-- Alerta de error -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Mensaje de confirmación -->
    <div
      v-if="successMessage"
      class="mb-4 rounded-md border border-emerald-800/70 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-300"
    >
      {{ successMessage }}
    </div>

    <!-- Formulario de creación de cuenta -->
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <!-- Campo opcional de nombre completo -->
      <div>
        <label for="register-name" class="block text-xs font-medium text-slate-300">
          Nombre completo
        </label>
        <input
          id="register-name"
          v-model="fullName"
          type="text"
          autocomplete="name"
          placeholder="Nombre y apellido"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Campo de correo electrónico -->
      <div>
        <label for="register-email" class="block text-xs font-medium text-slate-300">
          Correo electrónico
        </label>
        <input
          id="register-email"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          placeholder="usuario@dominio.com"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Campo de contraseña -->
      <div>
        <label for="register-password" class="block text-xs font-medium text-slate-300">
          Contraseña
        </label>
        <input
          id="register-password"
          v-model="password"
          type="password"
          required
          autocomplete="new-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Campo de confirmación de contraseña -->
      <div>
        <label for="register-confirm" class="block text-xs font-medium text-slate-300">
          Confirmar contraseña
        </label>
        <input
          id="register-confirm"
          v-model="confirmPassword"
          type="password"
          required
          autocomplete="new-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón de registro -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Registrando..." : "Crear cuenta" }}
      </button>
    </form>

    <!-- Pie con enlace para regresar al login -->
    <footer class="mt-6 border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
      ¿Ya tienes una cuenta?
      <button
        type="button"
        class="font-medium text-amber-400 hover:text-amber-300"
        @click="$emit('go-login')"
      >
        Inicia sesión
      </button>
    </footer>
  </div>
</template>

<script lang="ts">
import { RegisterFormLogic } from "./RegisterForm.ts";

export default RegisterFormLogic;
</script>
