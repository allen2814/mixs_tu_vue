<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/statistic/play/data';

  const [registerTable, { reload }] = useTable({
    title: '播放量统计',
    columns,
  });
</script>
