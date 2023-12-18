<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { list } from '@/api/data/month';
  import { columns } from '@/views/data/month/data';

  const [registerTable] = useTable({
    title: '包月列表',
    showTableSetting: true,
    rowKey: 'logid',
    api: list,
    columns,
    defSort: {
      orderBy: 'logid',
      orderType: 'desc',
    },
  });
</script>
