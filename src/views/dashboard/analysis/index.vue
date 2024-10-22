<template>
  <Card
    v-bind="$attrs"
    :tab-list="tabListTitle"
    @tab-change="onTabChange"
    :active-tab-key="activeKey"
  >
    <KeepAlive>
      <component :is="components[activeKey]" />
    </KeepAlive>
  </Card>
</template>
<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import Base from './Base.vue';
  import { ref } from 'vue';
  import Month from '@/views/dashboard/analysis/Month.vue';
  import Calendar from '@/views/dashboard/analysis/Calendar.vue';

  const activeKey = ref('tab3');
  const components = { tab1: Base, tab2: Month, tab3: Calendar };
  const tabListTitle = [
    {
      key: 'tab1',
      tab: '基础数据',
    },
    {
      key: 'tab2',
      tab: '连续包月数据',
    },
    {
      key: 'tab3',
      tab: '自动扣费数据',
    },
  ];

  function onTabChange(key) {
    activeKey.value = key;
  }
</script>
