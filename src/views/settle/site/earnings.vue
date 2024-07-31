<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { earningsColumns, earningsSearchSchemas } from '@/views/settle/site/data';

  const [registerTable] = useTable({
    title: '平台月总收入列表',
    showTableSetting: false,
    columns: earningsColumns,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      schemas: earningsSearchSchemas,
      baseColProps: {
        span: 6,
      },
      autoSubmitOnEnter: true,
    },
  });
</script>
