<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="用户播放剧集" width="50%">
    <AlbumListComponent :user-info="userInfo" :user-id="userId" :key="rerenderKey" />
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { ref, watch } from 'vue';
  import AlbumListComponent from '@/views/user/history/component/AlbumListComponent.vue';

  const userInfo = ref({});
  const userId = ref(0);
  const [registerDrawer] = useDrawerInner((e) => {
    if (e.user?.user_id) {
      userId.value = e.user.user_id;
    }
    userInfo.value = e.user;
  });

  const rerenderKey = ref(0); // 用于强制组件重新渲染
  watch(userId, () => {
    rerenderKey.value++;
  });
</script>

<style scoped lang="less"></style>
