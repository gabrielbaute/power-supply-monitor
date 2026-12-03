<!-- Componente de cambio de contraseña para el usuario autenticado -->
<template>
  <!-- Tarjeta de seguridad para actualización de contraseña -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6">
    <!-- Encabezado de la sección de seguridad -->
    <div class="mb-5 border-b border-slate-800 pb-4">
      <h2 class="text-base font-semibold text-slate-100">
        Seguridad y contraseña
      </h2>
      <p class="mt-0.5 text-xs text-slate-400">
        Ingresa tu contraseña actual para establecer una nueva
      </p>
    </div>

    <!-- Alerta de error de validación o respuesta del servidor -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Mensaje de confirmación de cambio de clave -->
    <div
      v-if="successMessage"
      class="mb-4 rounded-md border border-emerald-800/70 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-300"
    >
      {{ successMessage }}
    </div>

    <!-- Formulario de cambio de contraseña -->
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <!-- Contraseña actual -->
      <div>
        <label for="current-password" class="block text-xs font-medium text-slate-300">
          Contraseña actual
        </label>
        <input
          id="current-password"
          v-model="currentPassword"
          type="password"
          required
          autocomplete="current-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Nueva contraseña -->
      <div>
        <label for="new-password" class="block text-xs font-medium text-slate-300">
          Nueva contraseña
        </label>
        <input
          id="new-password"
          v-model="newPassword"
          type="password"
          required
          autocomplete="new-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Confirmación de nueva contraseña -->
      <div>
        <label for="confirm-new-password" class="block text-xs font-medium text-slate-300">
          Confirmar nueva contraseña
        </label>
        <input
          id="confirm-new-password"
          v-model="confirmNewPassword"
          type="password"
          required
          autocomplete="new-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón de actualización de contraseña -->
      <div class="flex justify-end pt-1">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ isSubmitting ? "Actualizando..." : "Cambiar contraseña" }}
        </button>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { ChangePasswordFormLogic } from "./ChangePasswordForm.ts";

export default ChangePasswordFormLogic;
</script>
