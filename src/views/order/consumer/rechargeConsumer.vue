<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import TableItem from './tableItem.vue';
  import { ref } from 'vue';

  const key = ref('day');

  const tabList = [
    {
      tab: '日汇总数据',
      key: 'day',
    },
    {
      tab: '月平均数据',
      key: 'month',
    },
  ];
  const onTabChange = (value: string) => {
    key.value = value;
  };
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="key" @tab-change="onTabChange">
      <component
        :is="TableItem"
        :key="key"
        :activeKey="key"
        :path="key === 'day' ? '/dashboard/analysis/table' : '/dashboard/analysis/table/month'"
      />
    </Card>
  </div>
</template>
