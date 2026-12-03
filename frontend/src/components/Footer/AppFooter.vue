<!-- Pie de página compartido por AuthLayout y MainLayout con la versión de la API -->
<template>
  <!-- Contenedor inferior fijo al flujo con borde superior y versión del servidor -->
  <footer class="flex h-11 items-center justify-between border-t border-slate-800 bg-slate-900/95 px-4 text-xs text-slate-400">
    <!-- Identificación del sistema en el extremo izquierdo -->
    <span>Power Supply Monitor</span>

    <!-- Indicador de versión del servidor obtenida desde la API en el extremo derecho -->
    <span class="font-mono text-slate-300">
      {{ versionLabel }}
    </span>
  </footer>
</template>

<script lang="ts">
import { AppFooterLogic } from "./AppFooter.ts";

export default AppFooterLogic;
</script>
