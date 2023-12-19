<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.dataIndex === 'result'">
          <template v-if="record.result.length > 0">
            <Tag
              v-for="(name, index) in record.result"
              :key="index"
              color="#2db7f5"
              class="!mr-2 mt-1"
            >
              {{ name }}
            </Tag>
          </template>
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/data/search/data';
  import { list } from '@/api/data/search';
  import { Tag } from 'ant-design-vue';

  const [registerTable] = useTable({
    title: '搜索列表',
    showTableSetting: true,
    rowKey: 'historyid',
    defSort: {
      orderBy: 'historyid',
      orderType: 'desc',
    },
    searchInfo: {
      showUser: true,
      type: 2,
    },
    columns,
    api: list,
  });
</script>
