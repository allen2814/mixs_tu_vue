<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'user_info'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_id }} </span>
          </div>
          <div>
            <span class="text-gray-400">昵称: </span>
            <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
          </div>
        </div>
      </template>
    </template>
  </BasicTable>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/order/consume/component/data';
  import { reward } from '@/api/order/consume';

  //columns合并
  const newColumns = columns.concat();
  newColumns.push({
    title: '投喂角色',
    dataIndex: ['role', 'name'],
  });
  const [registerTable] = useTable({
    title: '角色投喂记录',
    columns: newColumns,
    api: reward,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    showTableSetting: true,
    useSearchForm: true,
    searchInfo: {
      role: 1,
    },
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
    },
  });
</script>
