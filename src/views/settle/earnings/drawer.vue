<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="registerDrawer"
    title="用户播放剧集"
    width="50%"
    destroyOnClose
  >
    <BasicTable @register="registerTable">
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'user'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
              </a>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'album'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.album_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">名称: </span>
                <span class="whitespace-pre-wrap">{{ record.album.name }} </span>
              </a>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'sound'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.sound_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">名称: </span>
                <span class="whitespace-pre-wrap">{{ record.sound.full_name }} </span>
              </a>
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
  import { reactive } from 'vue';
  import { drawerColumns } from './data';
  import { playList } from '@/api/settle/album';

  const searchInfo = reactive({
    user_id: 0,
    date: [''],
  });
  const [registerDrawer] = useDrawerInner((e) => {
    console.log(e);

    Object.assign(searchInfo, e.searchInfo);
  });
  const [registerTable] = useTable({
    columns: drawerColumns,
    api: playList,
    showTableSetting: true,
    searchInfo: searchInfo,
    rowKey: 'statement_album_history_id',
    defSort: {
      orderBy: 'statement_album_history_id',
      orderType: 'desc',
    },
  });
</script>
