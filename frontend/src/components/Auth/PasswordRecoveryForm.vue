<!-- Formulario reutilizable de recuperación y restablecimiento de contraseña -->
<template>
  <!-- Contenedor con selector de paso, alertas y formularios de recuperación -->
  <div>
    <!-- Selector de modo entre solicitar token y restablecer contraseña -->
    <div class="mb-5 grid grid-cols-2 gap-2 rounded-lg bg-slate-950 p-1">
      <button
        type="button"
        :class="[
          'rounded-md py-1.5 text-xs font-medium transition-colors',
          mode === 'request'
            ? 'bg-slate-800 text-amber-300'
            : 'text-slate-400 hover:text-slate-200',
        ]"
        @click="switchMode('request')"
      >
        1. Solicitar token
      </button>
      <button
        type="button"
        :class="[
          'rounded-md py-1.5 text-xs font-medium transition-colors',
          mode === 'reset'
            ? 'bg-slate-800 text-amber-300'
            : 'text-slate-400 hover:text-slate-200',
        ]"
        @click="switchMode('reset')"
      >
        2. Restablecer clave
      </button>
    </div>

    <!-- Alerta de error -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Mensaje de confirmación -->
    <div
      v-if="statusMessage"
      class="mb-4 rounded-md border border-emerald-800/70 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-300"
    >
      {{ statusMessage }}
    </div>

    <!-- Formulario para solicitar recuperación por correo -->
    <form
      v-if="mode === 'request'"
      class="space-y-4"
      @submit.prevent="handleRequestRecovery"
    >
      <!-- Campo de correo electrónico -->
      <div>
        <label for="recovery-email" class="block text-xs font-medium text-slate-300">
          Correo electrónico registrado
        </label>
        <input
          id="recovery-email"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          placeholder="usuario@dominio.com"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón de solicitud -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Enviando..." : "Enviar instrucciones" }}
      </button>
    </form>

    <!-- Formulario para restablecer contraseña con token -->
    <form
      v-else
      class="space-y-4"
      @submit.prevent="handleResetPassword"
    >
      <!-- Campo de token -->
      <div>
        <label for="recovery-token" class="block text-xs font-medium text-slate-300">
          Token de recuperación
        </label>
        <input
          id="recovery-token"
          v-model="token"
          type="text"
          required
          placeholder="Pega el token de recuperación"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Campo de nueva contraseña -->
      <div>
        <label for="recovery-new-password" class="block text-xs font-medium text-slate-300">
          Nueva contraseña
        </label>
        <input
          id="recovery-new-password"
          v-model="newPassword"
          type="password"
          required
          autocomplete="new-password"
          placeholder="••••••••"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón de restablecimiento -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Guardando..." : "Restablecer contraseña" }}
      </button>
    </form>

    <!-- Pie para regresar al inicio de sesión -->
    <footer class="mt-6 border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
      <button
        type="button"
        class="font-medium text-amber-400 hover:text-amber-300"
        @click="$emit('go-login')"
      >
        Volver al inicio de sesión
      </button>
    </footer>
  </div>
</template>

<script lang="ts">
import { PasswordRecoveryFormLogic } from "./PasswordRecoveryForm.ts";

export default PasswordRecoveryFormLogic;
</script>
