<!-- Barra superior de navegación conectada al enrutador de Power Supply Monitor -->
<template>
  <!-- Cabecera fija superior con control de menú lateral y acciones de sesión -->
  <header class="flex h-14 items-center justify-between border-b border-slate-800 bg-slate-900 px-4">
    <!-- Sección izquierda con botón de menú y título de la ruta activa -->
    <div class="flex items-center gap-3">
      <!-- Botón para abrir o colapsar el menú lateral -->
      <button
        type="button"
        class="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
        @click="onToggleSidebar"
      >
        Menú
      </button>
      <!-- Título de la sección activa obtenida desde el router o prop -->
      <span class="text-sm font-semibold tracking-wide text-slate-100">
        {{ resolvedTitle }}
      </span>
    </div>

    <!-- Sección derecha con información de usuario y acción de cerrar sesión -->
    <div class="flex items-center gap-4">
      <!-- Etiqueta con el nombre del usuario autenticado -->
      <span v-if="username" class="text-xs text-slate-400">
        {{ username }}
      </span>
      <!-- Botón para desconectar la sesión y navegar a /login -->
      <button
        type="button"
        class="rounded-md border border-rose-800/60 bg-rose-950/40 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-900/50"
        @click="onLogout"
      >
        Salir
      </button>
    </div>
  </header>
</template>

<script lang="ts">
import { AppNavbarLogic } from "./AppNavbar.ts";

export default AppNavbarLogic;
</script>
