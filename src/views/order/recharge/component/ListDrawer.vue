<template>
  <BasicDrawer @register="registerDrawer" width="60%" title="用户记录">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <template #customTab="item">
        <span>
          {{ item.tab }}
        </span>
      </template>
      <component
        :is="component[activeKey]"
        :userId="userId"
        v-if="userId"
        :key="rerenderKey"
        :userInfo="userInfo"
      />
    </Card>
  </BasicDrawer>
</template>
<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { reactive, ref, watch } from 'vue';
  import { Card } from 'ant-design-vue';
  import UserRechargeList from '@/views/order/recharge/component/UserRechargeList.vue';
  import AlbumListComponent from '@/views/user/history/component/AlbumListComponent.vue';
  import StoryListComponent from '@/views/user/history/component/StoryListComponent.vue';

  const userId = ref<number>(0);
  const activeKey = ref('recharge');
  const userInfo = reactive({
    user_id: 0,
    user_name: '',
    nickname: '',
  });
  const component = {
    recharge: UserRechargeList,
    history: AlbumListComponent,
    historyStory: StoryListComponent,
  };
  const [registerDrawer] = useDrawerInner((e) => {
    userInfo.user_id = e.user_id;
    userInfo.user_name = e.name;
    userInfo.nickname = e.info?.nickname;
    userId.value = e.user_id;
  });

  const tabList = [
    {
      tab: '充值记录',
      key: 'recharge',
    },
    {
      tab: '收听记录',
      key: 'history',
    },
    {
      tab: '故事记录',
      key: 'historyStory',
    },
  ];

  function handleTabChange(e) {
    activeKey.value = e;
  }
  const rerenderKey = ref(0); // 用于强制组件重新渲染
  watch(userId, () => {
    rerenderKey.value++;
  });
</script>
