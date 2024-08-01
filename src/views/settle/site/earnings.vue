<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { earningsColumns, earningsSearchSchemas } from '@/views/settle/site/data';
  import { siteIncomeList } from '@/api/settle/site';

  const [registerTable] = useTable({
    title: '平台月总收入列表',
    showTableSetting: false,
    columns: earningsColumns,
    api: siteIncomeList,
    rowKey: 'statement_platform_income_id',
    defSort: {
      orderBy: 'statement_platform_income_id',
      orderType: 'desc',
    },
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
