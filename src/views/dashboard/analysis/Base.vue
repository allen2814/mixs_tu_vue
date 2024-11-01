<template>
  <div>
    <GrowCard :loading="loading" class="enter-y" />
    <div class="md:flex enter-y">
      <SiteAnalysis class="md:w-2/3 !my-15 enter-y" :loading="loading" />
      <SalesProductPie class="md:w-1/3 !my-15 mx-10px w-full" />
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import GrowCard from './components/GrowCard.vue';
  import SiteAnalysis from './components/SiteAnalysis.vue';
  import SalesProductPie from './components/SalesProductPie.vue';

  const loading = ref(true);

  setTimeout(() => {
    loading.value = false;
  }, 1500);
</script>
