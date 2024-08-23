<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <template #customTab="item">
        <span>
          {{ item.tab }}
        </span>
      </template>
      <component :is="component[activeKey]" series="2" />
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import { ref } from 'vue';
  import Album from '@/views/user/history/Album.vue';
  import List from '@/views/user/history/List.vue';
  import User from '@/views/user/history/User.vue';
  import Stat from '@/views/user/history/Stat.vue';

  const activeKey = ref('stat');
  const component = {
    album: Album,
    list: List,
    user: User,
    stat: Stat,
  };
  const tabList = [
    {
      tab: '收听剧集',
      key: 'album',
    },
    {
      tab: '收听用户',
      key: 'user',
    },
    {
      tab: '收听列表',
      key: 'list',
    },
    {
      tab: '付费章节统计',
      key: 'stat',
    },
  ];

  function handleTabChange(e) {
    activeKey.value = e;
  }
</script>

<style scoped lang="less"></style>
