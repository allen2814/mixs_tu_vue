<script setup lang="ts">
  import TableItem from '../components/tableItem.vue';
  import { ref } from 'vue';
  import { Card, Tooltip } from 'ant-design-vue';
  import { copyrightAlbumGet } from '@/api/copyright/album';
  import { CardTabListType } from 'ant-design-vue/es/card/Card';

  interface CardItem extends CardTabListType {
    tooltip?: string;
  }

  const activeKey = ref('1');

  const tabList = [
    {
      tab: '待填写',
      key: '1',
    },
    {
      tab: '临近到期(3个月)',
      key: '2',
    },
    {
      tab: '生效中',
      key: '3',
      tooltip: '当前时间在版权时间段内，且填写的版权信息有效',
    },
    {
      tab: '未生效',
      key: '4',
      tooltip: '当前时间不在版权时间段内',
    },
    {
      tab: '过期',
      key: '5',
      tooltip: '版权信息已不可用',
    },
  ];

  function handleTabChange(e) {
    activeKey.value = e;
  }
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <template #customTab="{ tab, tooltip }: CardItem">
        <Tooltip :title="tooltip">
          {{ tab }}
        </Tooltip>
      </template>
      <component
        :is="TableItem"
        :active-key="activeKey"
        :key="activeKey"
        :api="copyrightAlbumGet"
        path="/copyright/album/update"
        :type="1"
        :auth="['copyright:album:update']"
      />
    </Card>
  </div>
</template>
