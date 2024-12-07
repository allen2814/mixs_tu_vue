<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column: { dataIndex }, record }">
        <template v-if="Object.keys(keyMap).includes(dataIndex as string)">
          <div class="text-center" @click="handleDrawer(record, dataIndex)">
            <a>{{ record[dataIndex as keyof typeof record] ?? 0 }}</a>
          </div>
        </template>
        <template v-if="dataIndex === 'album_name'">
          <div class="text-center">
            <div>
              <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
              <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.album_is_vip" />
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
    <Drawer @register="registerDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, keyMap } from './data';
  import { useDrawer } from '@/components/Drawer';
  import Drawer from './component/Drawer.vue';
  import Icon from '@/components/Icon/Icon.vue';
  import { getStoryDataList } from '@/api/social/story_data';

  const [registerTable] = useTable({
    columns,
    api: getStoryDataList,
    defSort: {
      orderBy: 'created_at',
      orderType: 'desc',
    },
    pagination: true,
    showTableSetting: true,
  });

  const [registerDrawer, { openDrawer }] = useDrawer();

  function handleDrawer(record, dataIndex) {
    openDrawer(true, { ...record, dataIndex, path: keyMap[dataIndex] });
  }
</script>
