<template>
  <PageWrapper :fixedHeight="true">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <Button v-auth="['promotion:code:export']" type="primary" @click="handleExport"
          >导出
        </Button>
      </template>
      <template #rateRender="{ record = {}, column: { dataIndex } = {} }">
        <div class="tableRate">转化率：{{ record?.[dataIndex]?.rate ?? 0 }}%</div>
        <div class="tableRate">人数：{{ record?.[dataIndex]?.count ?? 0 }}</div>
        <div class="tableRate">金额：{{ (record?.[dataIndex]?.sum / 100).toFixed(2) }}</div>
      </template>
    </BasicTable>
  </PageWrapper>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { consumerExport, consumerList } from '@/api/order/consumer';
  import { Button } from 'ant-design-vue';
  import { columns, monthColumns } from './data';
  import { downloadByData } from '@/utils/file/download';
  import { computed } from 'vue';

  const { activeKey, path } = defineProps<{
    activeKey: string;
    path: string;
  }>();
  async function handleExport() {
    const data = await consumerExport();
    downloadByData(data, '消费行为数据.xlsx');
  }

  const column = computed(() => (activeKey === 'month' ? monthColumns : columns));

  const [registerTable] = useTable({
    title: '消费行为数据',
    showIndexColumn: false,
    api: (e) => consumerList(path, e),
    canResize: false,
    showTableSetting: true,
    defSort: {
      orderBy: 'date',
      orderType: 'desc',
    },
    columns: column.value,
  });
</script>

<style lang="less" scoped>
  .tableRate {
    color: rgb(71 85 105);
  }
</style>
