<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { useTable } from '@/components/Table';
  import { tableColumns } from '@/views/audio/promotion/data';
  import { list } from '@/api/audio/promotion';

  const [registerTable] = useTable({
    api: list,
    title: '推广词列表',
    columns: tableColumns,
    rowKey: 'novel_audio_promotion_keyword_id',
    fetchSetting: { totalField: 'pageInfo.total' },
    defSort: {
      orderBy: 'novel_audio_promotion_keyword_id',
      orderType: 'desc',
    },
  });
</script>
