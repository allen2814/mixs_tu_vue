<template>
  <BasicTable @register="register" />
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';

  const [register] = useTable({
    showIndexColumn: false,
    columns: [
      {
        dataIndex: 'date',
        title: '日期',
      },
      {
        title: '开通',
        dataIndex: 'open',
      },
      {
        title: '流失',
        dataIndex: 'close',
      },
      {
        title: '毛利',
        dataIndex: 'profit',
      },
    ],
  });
</script>
