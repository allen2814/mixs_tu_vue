<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="key" @tab-change="onTabChange">
      <component :is="TableItem" :key="key" :activeKey="key" />
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import TableItem from './component/TableItem.vue';
  import { ref } from 'vue';

  const key = ref('2');
  const tabList = [
    {
      key: '2',
      tab: '实体卡',
    },
    {
      key: '1',
      tab: '虚拟卡',
    },
  ];
  const onTabChange = (value: string) => {
    key.value = value;
  };
</script>
