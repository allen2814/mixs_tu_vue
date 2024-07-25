<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <template #customTab="item">
        <span>
          <Icon :icon="item.icon" />
          {{ item.tab }}
        </span>
      </template>
      <component :is="component[activeKey]" />
    </Card>
  </div>
</template>
<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import Icon from '@/components/Icon/Icon.vue';
  import AlipayTable from '@/views/user/agreement/component/AlipayTable.vue';
  import IosTable from '@/views/user/agreement/component/IosTable.vue';
  import { ref } from 'vue';

  const activeKey = ref('alipay');
  const component = {
    alipay: AlipayTable,
    ios: IosTable,
  };
  const tabList = [
    {
      tab: '支付宝',
      key: 'alipay',
      icon: 'fa6-brands:alipay',
    },
    {
      tab: 'IOS',
      key: 'ios',
      icon: 'ant-design:apple-filled',
    },
  ];

  function handleTabChange(e) {
    activeKey.value = e;
  }
</script>
