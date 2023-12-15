<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { list } from '@/api/settlement/cost';
  import { columns } from '@/views/settlement/cost/data';

  const [registerTable, { reload }] = useTable({
    title: '分成数据',
    showTableSetting: true,
    rowKey: 'user_sub_settlement_author_cost_id',
    api: list,
    columns,
    defSort: {
      orderBy: 'user_sub_settlement_author_cost_id',
      orderType: 'desc',
    },
    searchInfo: {
      showNovel: true,
      showUser: true,
    },
  });
</script>
