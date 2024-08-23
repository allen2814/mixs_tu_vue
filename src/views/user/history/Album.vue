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
        <template v-if="column.key === 'total_user_count'">
          <div class="text-center" @click="handleUserDrawer(record, false)">
            <a>{{ record['total_user_count'] }}</a>
          </div>
        </template>
        <template v-if="column.key === 'total_vip_count'">
          <div class="text-center" @click="handleUserDrawer(record, true)">
            <a>{{ record['total_vip_count'] }}</a>
          </div>
        </template>
        <template v-if="column.key === 'total_click'">
          <div class="text-center" @click="handleClickDrawer(record, true)">
            <a>{{ record['total_click'] }}</a>
          </div>
        </template>
        <template v-else-if="column.key === 'album_name'">
          <div class="text-center">
            <div>
              <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
              <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.album_is_vip" />
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
    <PlayListDrawer @register="registerPlayDrawer" />
    <SubListDrawer @register="registerSubDrawer" />
    <UserListDrawer @register="registerUserDrawer" />
    <AlbumClickDrawer @register="registerClickDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { albumSearchSchemas, columns } from '@/views/user/history/data';
  import { listAlbums } from '@/api/user/history';
  import { useDrawer } from '@/components/Drawer';
  import PlayListDrawer from '@/views/user/history/component/PlayListDrawer.vue';
  import SubListDrawer from '@/views/user/history/component/SubListDrawer.vue';
  import UserListDrawer from '@/views/user/history/component/UserListDrawer.vue';
  import Icon from '@/components/Icon/Icon.vue';
  import AlbumClickDrawer from '@/views/user/history/component/AlbumClickDrawer.vue';

  const props = defineProps({
    series: {
      type: String,
      default: '1,3',
    },
  });
  const [registerTable] = useTable({
    columns,
    api: listAlbums,
    defSort: {
      groupAlbum: true,
    },
    searchInfo: {
      series: props.series,
    },
    pagination: true,
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 8,
      },
      schemas: albumSearchSchemas,
    },
  });

  const [registerPlayDrawer, { openDrawer: openPlayDrawer }] = useDrawer();
  const [registerSubDrawer, { openDrawer: openSubDrawer }] = useDrawer();
  const [registerUserDrawer, { openDrawer: openUserDrawer }] = useDrawer();
  const [registerClickDrawer, { openDrawer: openClickDrawer }] = useDrawer();

  function handlePlayDrawer(albumId) {
    openPlayDrawer(true, { album_id: albumId });
  }
  function handleSubDrawer(albumId) {
    openSubDrawer(true, { album_id: albumId });
  }
  function handleUserDrawer(record, vip = false) {
    openUserDrawer(true, {
      album_id: record.album_id,
      album_name: record.album_name,
      vip: vip,
      is_vip: record.album_is_vip,
    });
  }
  function handleClickDrawer(record) {
    openClickDrawer(true, {
      album_id: record.album_id,
      album_name: record.album_name,
    });
  }
</script>
