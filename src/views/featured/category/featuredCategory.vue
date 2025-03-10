<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <component :is="TableItem" :activeKey="activeKey" :key="activeKey" />
    </Card>
  </div>
</template>
<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import { ref } from 'vue';
  import TableItem from './tableItem.vue';

  const activeKey = ref<any>(1);
  function handleTabChange(e) {
    activeKey.value = e;
  }
  const tabList = [
    {
      tab: '剧集',
      key: 1,
    },
    {
      tab: '短篇小说',
      key: 2,
    },
    {
      tab: '音乐',
      key: 3,
    },
  ] as any[];
</script>
