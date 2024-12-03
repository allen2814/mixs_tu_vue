<script setup lang="ts">
  import { BasicTable, useTable, TableImg } from '@/components/Table';
  import { getTopicList } from '@/api/social/topic';
  import { Tag } from 'ant-design-vue';
  import { columns } from './data';

  const [registerTable] = useTable({
    title: '话题列表',
    columns,
    api: getTopicList,
    canResize: false,
    showIndexColumn: false,
    showTableSetting: true,
    ellipsis: false,
    tableSetting: {
      redo: true,
      size: false,
    },
  });
</script>

<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.dataIndex === 'tags'">
          <Tag v-for="name in record.tags?.split?.(',')" :key="name">
            {{ name }}
          </Tag>
        </template>
        <template v-if="column.dataIndex === 'photo'">
          <div class="my-6">
            <TableImg :imgList="record.photo" :simpleShow="true" />
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
