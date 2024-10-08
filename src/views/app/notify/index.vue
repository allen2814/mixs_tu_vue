<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['app:notify:save']">新增</a-button>
      </template>
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '更新数据',
                icon: 'material-symbols:directory-sync',
                onClick: handleEdit.bind(null, record),
                auth: ['app:notify:update'],
                ifShow: () => {
                  const is_expired = dayjs().diff(record.updated_at, 'day') > 5;
                  return !is_expired;
                },
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['app:notify:delete'],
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
    <HandleModal @register="registerModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/app/notify/data';
  import HandleModal from '@/views/app/notify/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import { messageDelete, messageDetail, messageList } from '@/api/app/notify';
  import dayjs from 'dayjs';

  const [registerTable, { reload }] = useTable({
    title: '通知列表',
    showTableSetting: true,
    columns,
    rowKey: 'system_messages_id',
    api: messageList,
    defSort: {
      orderBy: ['updated_at', 'system_messages_id'],
      orderType: ['desc', 'desc'],
    },
    actionColumn: {
      title: '操作',
      width: 180,
      dataIndex: 'action',
      fixed: 'right',
    },
  });
  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }
  async function handleEdit(record: Recordable) {
    await messageDetail(record.system_messages_id);
    await reload();
  }
  async function handleDelete(record: Recordable) {
    await messageDelete(record.system_messages_id);
    await reload();
  }
</script>
