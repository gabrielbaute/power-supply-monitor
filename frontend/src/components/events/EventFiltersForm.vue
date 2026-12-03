<!-- Formulario de filtros para consultar el histórico de eventos eléctricos -->
<template>
  <!-- Tarjeta con campos de rango temporal, tipo de falla y límite por página -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado de la sección de filtros -->
    <header class="mb-4">
      <h2 class="text-sm font-semibold text-slate-100">
        Filtros de consulta
      </h2>
    </header>

    <!-- Formulario de parámetros temporales y de filtrado -->
    <form class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5" @submit.prevent="handleApply">
      <!-- Fecha y hora de inicio con zona horaria -->
      <div>
        <label for="filter-start-date" class="block text-xs font-medium text-slate-300">
          Desde (ISO / con zona)
        </label>
        <input
          id="filter-start-date"
          v-model="startDate"
          type="text"
          required
          placeholder="2026-12-01T00:00:00-04:00"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Fecha y hora de fin con zona horaria -->
      <div>
        <label for="filter-end-date" class="block text-xs font-medium text-slate-300">
          Hasta (ISO / con zona)
        </label>
        <input
          id="filter-end-date"
          v-model="endDate"
          type="text"
          required
          placeholder="2026-12-03T23:59:59-04:00"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Selector de tipo de evento eléctrico -->
      <div>
        <label for="filter-event-type" class="block text-xs font-medium text-slate-300">
          Tipo de evento
        </label>
        <select
          id="filter-event-type"
          v-model="eventType"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
        >
          <option value="">Todos los tipos</option>
          <option
            v-for="opt in eventTypeOptions"
            :key="opt.value"
            :value="opt.value"
          >
            {{ opt.label }}
          </option>
        </select>
      </div>

      <!-- Límite de registros por página -->
      <div>
        <label for="filter-limit" class="block text-xs font-medium text-slate-300">
          Límite de registros
        </label>
        <input
          id="filter-limit"
          v-model.number="limit"
          type="number"
          min="1"
          max="500"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón para ejecutar la consulta -->
      <div class="flex items-end">
        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ loading ? "Consultando..." : "Consultar" }}
        </button>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { EventFiltersFormLogic } from "./EventFiltersForm.ts";

export default EventFiltersFormLogic;
</script>
