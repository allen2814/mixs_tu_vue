<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info-cover'">
          <TableImg :imgList="[record.info.cover]" />
        </template>
        <template v-if="column.key === 'info-tags'">
          <Tag
            v-for="(name, index) in record.info.tags.split(',')"
            :key="index"
            color="#2db7f5"
            class="!mr-2 mt-1"
          >
            {{ name }}
          </Tag>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableImg, useTable } from '@/components/Table';
  import { columns } from '@/views/album/album/data';
  import { listAlbums } from '@/api/album/album';
  import { Tag } from 'ant-design-vue';

  const [registerTable] = useTable({
    title: '剧集列表',
    columns,
    api: listAlbums,
    showTableSetting: true,
    rowKey: 'album_id',
    defSort: {
      orderBy: ['album_id'],
      orderType: ['desc'],
    },
  });
</script>
