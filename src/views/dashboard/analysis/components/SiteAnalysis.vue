<template>
  <Card
    :tab-list="tabListTitle"
    v-bind="$attrs"
    :active-tab-key="activeKey"
    @tab-change="onTabChange"
  >
    <p v-if="activeKey === 'tab1'">
      <VisitAnalysis />
    </p>
    <p v-if="activeKey === 'tab2'">
      <VisitAnalysisBar />
    </p>
  </Card>
</template>
<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import VisitAnalysis from './VisitAnalysis.vue';
  import VisitAnalysisBar from './VisitAnalysisBar.vue';
  import { daily } from '@/api/dashboard/analysis';

  const activeKey = ref('tab1');
  onMounted(() => {
    daily();
  });
  const tabListTitle = [
    {
      key: 'tab1',
      tab: '访问量',
    },
    {
      key: 'tab2',
      tab: '订单量',
    },
  ];

  function onTabChange(key) {
    activeKey.value = key;
  }
</script>
