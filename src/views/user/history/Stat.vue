<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'album_name'">
        <div class="text-center">
          <div>
            <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
            <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.album_is_vip" />
          </div>
        </div>
      </template>
    </template>
  </BasicTable>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { albumSearchSchemas, statColumns } from '@/views/user/history/data';
  import { albumStat } from '@/api/user/history';
  import Icon from '@/components/Icon/Icon.vue';

  const [registerTable] = useTable({
    columns: statColumns,
    searchInfo: {
      groupAlbum: true,
      series: '2',
      is_commercial: '1',
    },
    api: albumStat,
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 8,
      },
      schemas: albumSearchSchemas.filter((item) => item.field !== 'date'),
    },
  });
</script>
