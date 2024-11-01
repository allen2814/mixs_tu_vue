<template>
  <DetailTable class="h-full w-full" :loading="loading" />
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import DetailTable from './DetailTable.vue';

  const loading = ref(true);

  setTimeout(() => {
    loading.value = false;
  }, 1000);
</script>
