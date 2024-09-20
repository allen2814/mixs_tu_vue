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
  import SoundRewardTable from '@/views/order/consume/component/SoundRewardTable.vue';
  import UserConsumeTable from '@/views/order/consume/component/UserConsumeTable.vue';
  import RoleFeedTable from '@/views/order/consume/component/RoleFeedTable.vue';

  const activeKey = ref('consume');
  const component = {
    consume: UserConsumeTable,
    sound: SoundRewardTable,
    role: RoleFeedTable,
  };
  const tabList = [
    {
      tab: '交易消耗',
      key: 'consume',
    },
    {
      tab: '音频投喂',
      key: 'sound',
    },
    {
      tab: '角色投喂',
      key: 'role',
    },
  ];

  function handleTabChange(e) {
    activeKey.value = e;
  }
</script>

<style scoped lang="less"></style>
