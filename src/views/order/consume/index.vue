<template>
  <div class="p-2"> <BasicTable @register="registerTable" /></div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/order/consume/data';
  import { reward } from '@/api/order/consume';

  const [registerTable] = useTable({
    title: '消费记录',
    columns,
    api: reward,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
    },
  });
</script>
