<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { surplusColumns, surplusSearchSchemas } from '@/views/settle/site/data';

  const [registerTable] = useTable({
    title: '收益分配列表',
    showTableSetting: false,
    columns: surplusColumns,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      schemas: surplusSearchSchemas,
      baseColProps: {
        span: 6,
      },
      autoSubmitOnEnter: true,
    },
  });
</script>
