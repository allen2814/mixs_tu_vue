<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
              </a>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'album'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.album_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">名称: </span>
                <span class="whitespace-pre-wrap">
                  {{ record.album.name }} {{ record?.album?.series_name }}
                </span>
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
  import { surplusColumns, surplusSearchSchemas } from '@/views/settle/site/data';
  import { siteSurplusList } from '@/api/settle/site';

  const [registerTable, { getRawDataSource }] = useTable({
    title: '用户结余详情列表',
    showTableSetting: false,
    columns: surplusColumns,
    rowKey: 'statement_album_platform_balance_id',
    api: siteSurplusList,
    defSort: {
      orderBy: 'statement_album_platform_balance_id',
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
      schemas: surplusSearchSchemas,
      baseColProps: {
        span: 6,
      },
      autoSubmitOnEnter: true,
    },
  });
</script>
