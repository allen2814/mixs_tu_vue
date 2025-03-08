<template>
  <div class="p-2">
    <BasicTable @register="registerTable" @edit-end="handleEditEnd">
      <template #toolbar>
        <ExportButton
          name="剧集结算管理"
          page="/settle/earnings/index"
          :auth="['settle:earnings:export']"
          :params="getExportParams"
        />
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'album'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.album_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">名称: </span>
                <span class="whitespace-pre-wrap">{{ record.album.name }} </span>
              </a>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { indexColumns, indexSearchSchemas } from '@/views/settle/earnings/data';
  import { incomeList } from '@/api/settle/album';
  import ExportButton from '@/views/setting/config/components/exportButton.vue';
  import { computed } from 'vue';
  import { message } from 'ant-design-vue';
  import { incomeUpdate } from '@/api/settle/earnings';
  import { formatNumber } from '@/utils/format';

  const [registerTable, { getRawDataSource, getForm, reload }] = useTable({
    title: '剧集结算管理',
    showTableSetting: true,
    columns: indexColumns,
    useSearchForm: true,
    rowKey: 'statement_album_id',
    api: incomeList,
    formConfig: {
      labelWidth: 120,
      schemas: indexSearchSchemas,
      baseColProps: {
        span: 8,
      },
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
          subsidy_income: formatNumber(Number(res.sum?.subsidy_income), 10000),
        },
      ];
    },
    defSort: {
      orderBy: 'statement_album_id',
      orderType: 'desc',
    },
  });

  const getExportParams = computed(() => {
    const formValues = getForm().getFieldsValue();
    return formValues;
  });

  async function handleEditEnd(e) {
    const statement_album_id = e.record.statement_album_id;
    try {
      await incomeUpdate(statement_album_id, { subsidy_income: e.value });
      message.success('操作成功');
    } finally {
      reload();
    }
  }
</script>
