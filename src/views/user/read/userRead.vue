<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'read_count'">
          <div class="text-center" @click="handlePlayDrawer(record)">
            <a>{{ record?.['read_count'] }}</a>
          </div>
        </template>
      </template>
    </BasicTable>
    <AlbumListDrawer @register="registerPlayDrawer" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, SorterResult, useTable } from '@/components/Table';
  import { columns } from '@/views/user/read/data';
  import { sumList } from '@/api/user/read';
  import { useDrawer } from '@/components/Drawer';
  import AlbumListDrawer from '@/views/user/history/component/AlbumListDrawer.vue';

  const [registerTable] = useTable({
    title: '用户收听时长列表',
    columns: columns,
    api: sumList,
    showTableSetting: true,
    sortFn: (sortInfo: SorterResult) => {
      return {
        orderBy: sortInfo.field,
        orderType: sortInfo.order == 'ascend' ? 'asc' : 'desc',
      };
    },
  });

  const [registerPlayDrawer, { openDrawer: openPlayDrawer }] = useDrawer();
  function handlePlayDrawer(record) {
    openPlayDrawer(true, {
      user: {
        user_id: record.user_id,
        user_is_vip: record.user?.is_vip,
        user_name: record.user.name,
        nickname: record.user.nickname,
      },
    });
  }
</script>
