<template>
  <BasicTable @register="registerTable" />
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';

  const [registerTable] = useTable({
    title: '用户列表',
    showTableSettings: true,
  });
</script>
