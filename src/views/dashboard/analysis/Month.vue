<template>
  <div>
    <MonthTotalCard />
    <div class="py-2">
      <MonthEchart />
    </div>
    <div class="md:flex enter-y">
      <MonthTable class="md:w-2/3 h-full w-full" />
      <MonthPie class="md:w-1/3 w-full" />
    </div>
  </div>
</template>
<script setup lang="ts">
  import MonthTotalCard from '@/views/dashboard/analysis/components/MonthTotalCard.vue';
  import MonthEchart from '@/views/dashboard/analysis/components/MonthEchart.vue';
  import MonthTable from '@/views/dashboard/analysis/components/MonthTable.vue';
  import MonthPie from '@/views/dashboard/analysis/components/MonthPie.vue';
</script>
