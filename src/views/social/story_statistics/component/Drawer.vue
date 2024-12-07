<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" :title="data.title" width="50%">
    <BasicTable @register="registerTable">
      <template #userInfoRender="{ record }">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_info.user_id }} </span>
          </div>
          <div>
            <span class="text-gray-400">昵称: </span>
            <span class="whitespace-pre-wrap">{{ record.user_info.nickname }} </span>
          </div>
        </div>
      </template>
    </BasicTable>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { BasicTable, useTable } from '@/components/Table';
  import { useDrawerInner } from '@/components/Drawer';
  import { computed, nextTick, ref } from 'vue';
  import { favoritesColumns, goodsColumns, userColumns } from '../data';
  import { getDrawerList } from '@/api/social/story_data';

  const data = ref<{ title?: string; dataIndex: string }>({});
  const [registerDrawer] = useDrawerInner((e) => {
    data.value = e;
    nextTick(() => {
      reload();
    });
  });

  const columns = computed(() => {
    if (data.value.dataIndex === 'good_total') return goodsColumns;
    if (data.value.dataIndex === 'favorites_total') return favoritesColumns;
    return userColumns;
  });

  const [registerTable, { reload }] = useTable({
    columns,
    api: (e) => getDrawerList({ ...e, ...data.value }),
    pagination: true,
    showTableSetting: true,
  });
</script>

<style scoped lang="less"></style>
