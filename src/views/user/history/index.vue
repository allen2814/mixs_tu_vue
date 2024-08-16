<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'total_play_count'">
          <div class="text-center" @click="handlePlayDrawer(record['album_id'])">
            <a>{{ record['total_play_count'] }}</a>
          </div>
        </template>
        <template v-if="column.key === 'total_follow_count'">
          <div class="text-center" @click="handleSubDrawer(record['album_id'])">
            <a>{{ record['total_follow_count'] }}</a>
          </div>
        </template>
      </template>
    </BasicTable>
    <PlayListDrawer @register="registerPlayDrawer" />
    <SubListDrawer @register="registerSubDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/user/history/data';
  import { listAlbums } from '@/api/user/history';
  import { useDrawer } from '@/components/Drawer';
  import PlayListDrawer from '@/views/user/history/component/PlayListDrawer.vue';
  import SubListDrawer from '@/views/user/history/component/SubListDrawer.vue';

  const [registerTable] = useTable({
    title: '收听记录',
    columns,
    api: listAlbums,
    defSort: {
      groupAlbum: true,
    },
    showTableSetting: true,
    tableSetting: {},
  });

  const [registerPlayDrawer, { openDrawer: openPlayDrawer }] = useDrawer();
  const [registerSubDrawer, { openDrawer: openSubDrawer }] = useDrawer();

  function handlePlayDrawer(albumId) {
    openPlayDrawer(true, { album_id: albumId });
  }
  function handleSubDrawer(albumId) {
    openSubDrawer(true, { album_id: albumId });
  }
</script>
