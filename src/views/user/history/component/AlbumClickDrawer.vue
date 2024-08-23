<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="剧集点击数据" width="45%">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'album_name'">
          <div class="text-center">
            <span class="whitespace-pre-wrap">{{ album_name }}</span>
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
  import { clickColumns } from '@/views/user/history/component/componentData';
  import { listStat } from '@/api/user/history';
  import { nextTick, reactive, ref } from 'vue';

  const searchInfo = reactive({
    album_id: 0,
  });
  const album_name = ref<string>('');
  const [registerDrawer] = useDrawerInner((e) => {
    searchInfo.album_id = e.album_id;
    album_name.value = e.album_name;

    nextTick(() => {
      reload();
    });
  });
  const [registerTable, { reload }] = useTable({
    columns: clickColumns,
    api: listStat,
    immediate: false,
    searchInfo,
    showTableSetting: true,
  });
</script>
