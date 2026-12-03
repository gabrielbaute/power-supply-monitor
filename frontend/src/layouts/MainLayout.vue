<!-- Layout principal de la aplicación autenticada con Navbar, Sidebar, contenido y Footer -->
<template>
  <!-- Contenedor raíz en columna que ocupa toda la altura de pantalla -->
  <div class="flex min-h-screen flex-col bg-slate-950 text-slate-100">
    <!-- Barra superior de navegación con control de menú lateral y cierre de sesión -->
    <AppNavbar
      :title="pageTitle"
      :username="username"
      @toggle-sidebar="toggleSidebar"
      @logout="handleLogout"
    />

    <!-- Cuerpo central dividido en barra lateral de navegación y área de contenido -->
    <div class="flex flex-1">
      <!-- Barra lateral replegable con los enlaces de módulos -->
      <AppSidebar
        :open="isSidebarOpen"
        :active-id="activeNavId"
        :items="navItems"
        @select-item="handleSelectNavItem"
      />

      <!-- Contenedor principal donde se renderiza la vista activa -->
      <main class="flex-1 overflow-y-auto p-6">
        <div class="mx-auto max-w-6xl">
          <slot />
        </div>
      </main>
    </div>

    <!-- Pie de página común con las versiones del servidor y del frontend -->
    <AppFooter
      :server-version="serverVersion"
      :frontend-version="frontendVersion"
      :is-loading-version="isLoadingVersion"
    />
  </div>
</template>

<script lang="ts">
import { MainLayoutLogic } from "./MainLayout.ts";

export default MainLayoutLogic;
</script>
