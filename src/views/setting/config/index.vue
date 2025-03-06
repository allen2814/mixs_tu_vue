<script setup lang="ts">
  import { ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import Table from './tableItem.vue';

  function handleTabChange(e) {
    activeKey.value = e;
  }
  const activeKey = ref('1');
  const tabList = [
    {
      tab: '正在导出',
      key: '1',
    },
    {
      tab: '导出成功',
      key: '2',
    },
    {
      tab: '导出失败',
      key: '3',
    },
  ];
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <component :is="Table" :key="activeKey" :type="activeKey" />
    </Card>
  </div>
</template>
