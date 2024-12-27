<script setup lang="ts">
  import { ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import Table from './table.vue';

  function handleTabChange(e) {
    activeKey.value = e;
  }
  const activeKey = ref('1');
  const tabList = [
    {
      tab: '兔U后台系统',
      key: '1',
    },
    {
      tab: '创作者',
      key: '2',
    },
  ];
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <keep-alive>
        <component :is="Table" :key="activeKey" :platformType="activeKey" />
      </keep-alive>
    </Card>
  </div>
</template>
