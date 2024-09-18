<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'album'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.album_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">名称: </span>
              <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/rank/subscribe/data';
  import { getList } from '@/api/rank/subscribe';

  const [registerTable] = useTable({
    title: '追剧榜单',
    columns,
    showTableSetting: true,
    api: getList,
  });
</script>
