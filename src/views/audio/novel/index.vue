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
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑书单信息',
                onClick: handleEdit.bind(null, record),
                auth: ['system:user:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此书单',
                auth: ['system:user:delete'],
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script lang="ts" setup>
  import { BasicTable, useTable, TableAction, TableImg, SorterResult } from '/@/components/Table';
  import { columns } from '@/views/audio/novel/data';
  import { audioList } from '@/api/audio/novel';

  const [registerTable, { reload }] = useTable({
    title: '有声列表',
    rowKey: 'articleid',
    columns,
    api: audioList,
    showTableSetting: true,
    fetchSetting: { totalField: 'pageInfo.total' },
    defSort: {
        orderBy: 'articleid',
        orderType: 'desc',
    },
    searchInfo: {
      bookType: 3,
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

  function handleEdit(record) {
    reload();
  }

  function handleDelete(record) {}
</script>
