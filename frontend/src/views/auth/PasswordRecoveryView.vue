<!-- Vista de recuperación y restablecimiento de contraseña -->
<template>
  <!-- Tarjeta principal de recuperación de credenciales -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
    <!-- Encabezado descriptivo según el paso activo -->
    <header class="mb-5">
      <h1 class="text-xl font-semibold text-slate-100">
        Recuperar contraseña
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Solicita un token por correo o aplica uno ya recibido
      </p>
    </header>

    <!-- Selector de modo entre solicitud de enlace y aplicación de token -->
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

    <!-- Mensaje de error de operación -->
    <div
      v-if="errorMessage"
      class="mb-4 rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Mensaje de confirmación del servidor -->
    <div
      v-if="statusMessage"
      class="mb-4 rounded-md border border-emerald-800/70 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-300"
    >
      {{ statusMessage }}
    </div>

    <!-- Formulario paso 1: solicitud de recuperación por correo electrónico -->
    <form
      v-if="mode === 'request'"
      class="space-y-4"
      @submit.prevent="handleRequestRecovery"
    >
      <!-- Campo de correo electrónico de la cuenta -->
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

      <!-- Botón de solicitud de recuperación -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Enviando..." : "Enviar instrucciones" }}
      </button>
    </form>

    <!-- Formulario paso 2: ingreso de token y nueva contraseña -->
    <form
      v-else
      class="space-y-4"
      @submit.prevent="handleResetPassword"
    >
      <!-- Campo de token recibido -->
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

      <!-- Botón de confirmación de nueva contraseña -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{ isSubmitting ? "Guardando..." : "Restablecer contraseña" }}
      </button>
    </form>

    <!-- Pie de tarjeta con regreso al inicio de sesión -->
    <footer class="mt-6 border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
      <button
        type="button"
        class="font-medium text-amber-400 hover:text-amber-300"
        @click="$emit('go-login')"
      >
        Volver al inicio de sesión
      </button>
    </footer>
  </section>
</template>

<script lang="ts">
import { PasswordRecoveryViewLogic } from "./PasswordRecoveryView.ts";

export default PasswordRecoveryViewLogic;
</script>
