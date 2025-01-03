<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'user_info'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { getSearchList } from '@/api/app/search';
  import { columns, searchSchemas } from './data';

  const [registerTable] = useTable({
    title: '搜索记录',
    api: getSearchList,
    columns,
    rowKey: 'id',
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
    },
  });
</script>
