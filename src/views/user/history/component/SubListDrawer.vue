<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="追剧列表" width="50%">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'user_info'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">手机号: </span>
              <span class="whitespace-pre-wrap">{{ record.user.name }} </span>
            </div>
            <div>
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.user.info.nickname }} </span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { BasicTable, useTable } from '@/components/Table';
  import { useDrawerInner } from '@/components/Drawer';
  import { subscribeAlbum } from '@/api/user/history';
  import { nextTick, reactive } from 'vue';
  import { subSchemas } from '@/views/user/history/component/componentData';

  const searchInfo = reactive({
    album_id: 0,
    user_id: 0,
  });
  const [registerDrawer] = useDrawerInner((e) => {
    if (e.album_id) {
      searchInfo.album_id = e.album_id;
    }
    if (e.user_id) {
      searchInfo.user_id = e.user_id;
    }
    nextTick(() => {
      reload();
    });
  });
  const [registerTable, { reload }] = useTable({
    api: subscribeAlbum,
    immediate: false,
    searchInfo,
    columns: subSchemas,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
  });
</script>

<style scoped lang="less"></style>
