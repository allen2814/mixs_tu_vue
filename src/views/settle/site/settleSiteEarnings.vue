<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { earningsColumns, earningsSearchSchemas } from '@/views/settle/site/data';
  import { siteIncomeList } from '@/api/settle/site';

  const [registerTable, { getRawDataSource }] = useTable({
    title: '平台月总收入列表',
    showTableSetting: false,
    columns: earningsColumns,
    api: siteIncomeList,
    rowKey: 'statement_platform_income_id',
    defSort: {
      orderBy: 'statement_platform_income_id',
      orderType: 'desc',
    },
    beforeFetch: (params) => {
      const { field, order, ...res } = params;
      if (field && order) {
        res.orderBy = field;
        res.orderType = order === 'ascend' ? 'asc' : 'desc';
      }
      return res;
    },
    showSummary: true,
    summaryFunc: () => {
      const res = getRawDataSource();
      return [
        {
          _index: '合计',
          ...(res.sum ?? {}),
        },
      ];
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
