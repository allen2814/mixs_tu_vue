<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { useTable } from '@/components/Table';
  import { list } from '@/api/promotion/settle';
  import { tableColumns } from '@/views/promotion/settle/data';

  const [registerTable] = useTable({
    api: list,
    title: '推广词搜索列表',
    showTableSetting: true,
    columns: tableColumns,
    rowKey: 'novel_novel_audio_promotion_id',
    defSort: {
      orderBy: 'novel_novel_audio_promotion_id',
      orderType: 'desc',
    },
    searchInfo: {
      showWord: true,
      showUser: true,
    },
    useSearchForm: false,
  });
</script>
