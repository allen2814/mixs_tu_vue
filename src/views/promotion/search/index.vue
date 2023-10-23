<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>

<script setup lang="ts">
  import { useTable } from '@/components/Table';
  import { list } from '@/api/promotion/search';
  import { tableColumns } from '@/views/promotion/search/data';
  import BasicTable from '@/components/Table/src/BasicTable.vue';

  const [registerTable] = useTable({
    api: list,
    title: '推广词搜索列表',
    columns: tableColumns,
    showTableSetting: true,
    rowKey: 'novel_audio_promotion_search_id',
    defSort: {
      orderBy: 'novel_audio_promotion_search_id',
      orderType: 'desc',
    },
    searchInfo: {
      showWord: true,
      showUser: true,
    },
    useSearchForm: false,
  });
</script>
