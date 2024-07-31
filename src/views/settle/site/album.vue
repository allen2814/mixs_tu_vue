<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/settle/site/data';

  const [registerTable] = useTable({
    title: '剧集平台月收益列表',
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
