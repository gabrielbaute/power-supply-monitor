<!-- Pie de página compartido por AuthLayout y MainLayout con versiones de backend y frontend -->
<template>
  <!-- Contenedor inferior fijo al flujo con borde superior y versiones del sistema -->
  <footer class="flex h-11 items-center justify-between border-t border-slate-800 bg-slate-900/95 px-4 text-xs text-slate-400">
    <!-- Identificación del sistema en el extremo izquierdo -->
    <span>Power Supply Monitor</span>

    <!-- Indicadores de versión del servidor (API) y del cliente (Frontend) -->
    <div class="flex items-center gap-3 font-mono text-slate-300">
      <span>{{ backendVersionLabel }}</span>
      <span class="text-slate-600">|</span>
      <span>{{ frontendVersionLabel }}</span>
    </div>
  </footer>
</template>

<script lang="ts">
import { AppFooterLogic } from "./AppFooter.ts";

export default AppFooterLogic;
</script>
