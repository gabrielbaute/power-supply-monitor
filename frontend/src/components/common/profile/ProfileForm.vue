<!-- Componente de consulta y edición del perfil del usuario autenticado -->
<template>
  <!-- Tarjeta principal de datos de cuenta -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6">
    <!-- Encabezado con título y botón de recarga -->
    <div class="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
      <div>
        <h2 class="text-base font-semibold text-slate-100">
          Información de cuenta
        </h2>
        <p class="mt-0.5 text-xs text-slate-400">
          Actualiza tu nombre de usuario y correo electrónico
        </p>
      </div>
      <!-- Botón para refrescar los datos desde la API -->
      <button
        type="button"
        :disabled="isLoading || isSaving"
        class="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-50"
        @click="loadProfile"
      >
        {{ isLoading ? "Cargando..." : "Recargar" }}
      </button>
    </div>

    <!-- Alerta de error de carga o guardado -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Mensaje de confirmación al guardar cambios -->
    <div
      v-if="successMessage"
      class="mb-4 rounded-md border border-emerald-800/70 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-300"
    >
      {{ successMessage }}
    </div>

    <!-- Metadatos de solo lectura devueltos por el backend -->
    <dl
      v-if="profile"
      class="mb-5 grid grid-cols-1 gap-3 rounded-lg border border-slate-800/80 bg-slate-950/70 p-3.5 text-xs sm:grid-cols-3"
    >
      <!-- Rol asignado al usuario -->
      <div>
        <dt class="text-slate-400">Rol</dt>
        <dd class="mt-1 font-mono font-medium text-amber-300">{{ profile.role }}</dd>
      </div>
      <!-- Estado actual de la cuenta -->
      <div>
        <dt class="text-slate-400">Estado</dt>
        <dd class="mt-1 font-mono font-medium text-slate-200">{{ profile.status }}</dd>
      </div>
      <!-- Fecha de creación del registro -->
      <div>
        <dt class="text-slate-400">Alta</dt>
        <dd class="mt-1 font-mono text-slate-300">{{ profile.created_at }}</dd>
      </div>
    </dl>

    <!-- Formulario editable de username y email -->
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <!-- Campo de nombre de usuario -->
      <div>
        <label for="profile-username" class="block text-xs font-medium text-slate-300">
          Nombre de usuario
        </label>
        <input
          id="profile-username"
          v-model="username"
          type="text"
          required
          :disabled="isLoading || isSaving"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none disabled:opacity-60"
        />
      </div>

      <!-- Campo de correo electrónico -->
      <div>
        <label for="profile-email" class="block text-xs font-medium text-slate-300">
          Correo electrónico
        </label>
        <input
          id="profile-email"
          v-model="email"
          type="email"
          required
          :disabled="isLoading || isSaving"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none disabled:opacity-60"
        />
      </div>

      <!-- Botón de guardado de cambios -->
      <div class="flex justify-end pt-1">
        <button
          type="submit"
          :disabled="isLoading || isSaving"
          class="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ isSaving ? "Guardando..." : "Guardar cambios" }}
        </button>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { ProfileFormLogic } from "./ProfileForm.ts";

export default ProfileFormLogic;
</script>
