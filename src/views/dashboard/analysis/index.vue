<template>
  <Card
    v-bind="$attrs"
    :tab-list="tabListTitle"
    @tab-change="onTabChange"
    :active-tab-key="activeKey"
  >
    <p v-if="activeKey === 'tab1'">
      <Base />
    </p>
    <p v-if="activeKey === 'tab2'">
      <Month />
    </p>
  </Card>
</template>
<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import Base from './Base.vue';
  import { ref } from 'vue';
  import Month from '@/views/dashboard/analysis/Month.vue';

  const activeKey = ref('tab1');
  const tabListTitle = [
    {
      key: 'tab1',
      tab: '基础数据',
    },
    {
      key: 'tab2',
      tab: '连续包月数据',
    },
  ];

  function onTabChange(key) {
    activeKey.value = key;
  }
</script>
