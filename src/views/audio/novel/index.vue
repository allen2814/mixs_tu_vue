<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'cover'">
          <TableImg :size="60" :simpleShow="true" :imgList="[text]" />
        </template>
        <template v-else-if="column.key === 'type'">
          <div>
            <div>
              <span class="text-gray-400">类型: </span>
              <span v-if="record.audio.is_single_chapter === 0" class="text-amber-300">多章节</span>
              <span v-else class="text-lime-500">单章节</span>
            </div>
            <div>
              <span class="text-gray-400">{{
                record.audio.is_single_chapter === 0 ? '免费章节数: ' : '免费时长: '
              }}</span>
              <span v-if="record.audio.is_single_chapter === 1"
                >{{ record.audio.free_duration }}秒</span
              >
              <span v-else>{{ record.audio.free_chapter_num }}章</span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script lang="ts" setup>
  import { BasicTable, useTable, TableAction, TableImg } from '/@/components/Table';
  import { columns } from '@/views/audio/novel/data';
  import { audioList } from '@/api/audio/novel';

  const [registerTable, { reload }] = useTable({
    title: '有声列表',
    rowKey: 'articleid',
    columns,
    api: audioList,
    searchInfo: {
      bookType: 3,
      orderBy: 'articleid',
      orderType: 'desc',
      showAuthor: true,
      showSort: true,
    },
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });
</script>
