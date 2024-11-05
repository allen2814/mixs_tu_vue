<template>
  <PageWrapper :fixedHeight="true">
    <BasicTable @register="registerTable">
      <template #rateRender="{ record = {}, column: { dataIndex } = {} }">
        <div class="tableRate">转化率：{{ record?.[dataIndex]?.rate ?? 0 }}%</div>
        <div class="tableRate">人数：{{ record?.[dataIndex]?.count ?? 0 }}</div>
        <div class="tableRate">金额：{{ (record?.[dataIndex]?.sum ?? 0 / 100).toFixed(2) }}</div>
      </template>
    </BasicTable>
  </PageWrapper>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { consumerList } from '@/api/order/consumer';
  import { columns } from './data';

  const [registerTable] = useTable({
    title: '消费行为数据',
    showIndexColumn: false,
    api: consumerList,
    canResize: false,
    showTableSetting: true,
    scroll: {
      x: 1600,
    },
    defSort: {
      orderBy: 'date',
      orderType: 'desc',
    },
    columns,
  });
</script>

<style lang="less" scoped>
  .tableRate {
    color: rgb(71 85 105);
  }
</style>
