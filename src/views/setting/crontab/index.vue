<script setup lang="ts">
  import { ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import System from './CronSystem.vue';

  const activeKey = ref('custom');

  const tabList = [
    {
      tab: '剧集任务',
      key: 'custom',
    },
    {
      tab: '系统任务',
      key: 'system',
    },
  ];
  const component = {
    system: System,
    custom: System,
  };

  const handleTabChange = (key) => {
    activeKey.value = key;
  };
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <component :is="component[activeKey]" :activeKey="activeKey" :key="activeKey" />
    </Card>
  </div>
</template>
