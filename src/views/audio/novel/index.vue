<template>
  <div class="p-2">
    <BasicTable @register="registerTable"></BasicTable>
  </div>
</template>

<script lang="ts" setup>
import {BasicTable, useTable, TableAction} from '/@/components/Table';
import {columns} from "@/views/audio/novel/data";
import {audioList} from "@/api/audio/novel";

const [registerTable,{reload}]=useTable({
  title:'有声列表',
  rowKey: 'articleid',
  columns,
  api:audioList,
  actionColumn: {
    width: 180,
    title: '操作',
    dataIndex: 'action',
    fixed: 'right',
  },
})
</script>
