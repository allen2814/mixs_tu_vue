<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { earningsColumns, earningsSearchSchemas } from '@/views/settle/site/data';
  import { siteIncomeList } from '@/api/settle/site';
  import ExportButton from '@/views/setting/config/components/exportButton.vue';
  import { computed } from 'vue';

  const [registerTable, { getRawDataSource, getForm }] = useTable({
    title: '平台月收益管理',
    showTableSetting: true,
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

  const getExportParams = computed(() => {
    const formValues = getForm().getFieldsValue();
    return formValues;
  });
</script>

<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <ExportButton
          name="平台月收益管理"
          page="/settle/site/earnings"
          :auth="['settle:site:export']"
          :params="getExportParams"
        />
      </template>
    </BasicTable>
  </div>
</template>
