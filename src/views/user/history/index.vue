<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <template #customTab="item">
        <span>
          {{ item.tab }}
        </span>
      </template>
      <component :is="component[activeKey]" />
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import { ref } from 'vue';
  import Album from '@/views/user/history/Album.vue';
  import List from '@/views/user/history/List.vue';

  const activeKey = ref('album');
  const component = {
    album: Album,
    list: List,
  };
  const tabList = [
    {
      tab: '收听剧集',
      key: 'album',
      icon: 'fa6-brands:alipay',
    },
    {
      tab: '收听列表',
      key: 'list',
      icon: 'ant-design:apple-filled',
    },
  ];

  function handleTabChange(e) {
    activeKey.value = e;
  }
</script>

<style scoped lang="less"></style>
