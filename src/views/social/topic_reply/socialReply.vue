<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from './data';
  import { getTopicReplyList, putRestoreReply } from '@/api/social/topic';
  import { message } from 'ant-design-vue';

  const [registerTable, { reload }] = useTable({
    title: '评论列表',
    columns,
    api: getTopicReplyList,
    canResize: true,
    ellipsis: false,
    showIndexColumn: true,
    showTableSetting: true,
    tableSetting: {
      redo: true,
      size: false,
    },
    actionColumn: {
      title: '操作',
      width: 180,
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  const handleRestore = async (record: Recordable) => {
    const res = await putRestoreReply(record.id);
    if (res) {
      message.success('恢复成功');
      reload();
    }
  };
</script>

<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.dataIndex === 'action'">
          <TableAction
            :actions="[
              {
                label: '内容恢复',
                icon: 'mdi:restore',
                auth: ['social:topic:reply:update'],
                onClick: handleRestore.bind(null, record),
                color: 'warning',
                ifShow: record.is_recover === 1,
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
  </div>
</template>
