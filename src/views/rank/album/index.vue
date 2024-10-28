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
        <template v-else-if="column.key === 'heat_value'">
          <div class="text-center">
            <div>{{ record.heat_value.toFixed(2) }}w</div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { rankAlbumList } from '@/api/rank/album';
  import { columns, searchSchemas } from '@/views/rank/album/data';

  const [registerTable] = useTable({
    title: '剧集播放数据',
    api: rankAlbumList,
    columns,
    sortFn: (sortInfo) => {
      return {
        orderBy: sortInfo.field,
      };
    },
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
