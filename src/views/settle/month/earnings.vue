<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/settle/month/data';

  const [registerTable] = useTable({
    title: '收益分配列表',
    showTableSetting: false,
    columns,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      schemas: searchSchemas,
      baseColProps: {
        span: 6,
      },
    },
  });
</script>
