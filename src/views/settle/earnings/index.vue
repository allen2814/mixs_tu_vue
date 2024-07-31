<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { indexColumns, indexSearchSchemas } from '@/views/settle/earnings/data';

  const [registerTable] = useTable({
    title: '剧集月结算列表',
    showTableSetting: false,
    columns: indexColumns,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      schemas: indexSearchSchemas,
      baseColProps: {
        span: 8,
      },
    },
  });
</script>
