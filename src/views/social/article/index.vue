<template>
  <BasicTable @register="registerTable" />
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';

  const [registerTable] = useTable();
</script>
