<template>
  <div class="p-2">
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
      <template #pay_orders="{ record = {} }">
        <div class="tableRate">总：{{ record?.pay_orders ?? 0 }}</div>
        <div class="tableRate">连续包月：{{ record?.month_count ?? 0 }}</div>
        <div class="tableRate">新增：{{ record?.pay_orders - record?.month_count || 0 }}</div>
      </template>
      <template #pay_amount="{ record = {} }">
        <div class="tableRate">总：{{ (record?.pay_amount / 100).toFixed(2) ?? 0 }}</div>
        <div class="tableRate">连续包月：{{ (record?.month_sum / 100).toFixed(2) ?? 0 }}</div>
        <div class="tableRate">
          新增：{{ (record?.pay_amount / 100 - record?.month_sum / 100).toFixed(2) || 0 }}
        </div>
      </template>
      <template #origin="{ record = {} }">
        <div class="tableRate">IOS：{{ (record?.ios / 100).toFixed(2) ?? 0 }}</div>
        <div class="tableRate">安卓：{{ (record?.android / 100).toFixed(2) ?? 0 }}</div>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { consumerExport, consumerList } from '@/api/order/consumer';
  import { Button } from 'ant-design-vue';
  import { columns, monthColumns, searchSchemas } from './data';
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
  const title = computed(() => (activeKey === 'month' ? '月平均数据' : '日汇总数据'));

  const [registerTable] = useTable({
    title: title,
    showIndexColumn: false,
    beforeFetch: (params) => {
      const { field, order, ...res } = params;
      if (field && order) {
        res.orderBy = field;
        res.orderType = order === 'ascend' ? 'asc' : 'desc';
      }
      return res;
    },
    api: (e) => consumerList(path, e),
    canResize: true,
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      baseColProps: {
        span: 8,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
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
