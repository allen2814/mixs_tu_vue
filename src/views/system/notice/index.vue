<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['system:notice:save']">
          添加公告
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                onClick: handleEdit.bind(null, record),
                auth: ['system:menu:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
                auth: ['system:menu:delete'],
              },
            ]"
          /> </template
      ></template>
    </BasicTable>
    <NoticeModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/system/notice/data';
  import { del, list } from '@/api/sys/notice';
  import NoticeModal from '@/views/system/notice/component/NoticeModal.vue';
  import { useModal } from '@/components/Modal';

  const [registerTable, { reload }] = useTable({
    title: '系统公告',
    columns,
    api: list,
    defSort: {
      orderBy: ['id'],
      orderType: ['desc'],
    },
    actionColumn: {
      width: 200,
      fixed: 'right',
      title: '操作',
      dataIndex: 'action',
    },
  });

  const [registerModal, { openModal }] = useModal();

  function handleCreate() {
    openModal(true, { isUpdate: false });
  }

  function handleEdit(record: Recordable) {
    openModal(true, { isUpdate: true, recode: record });
  }

  function handleDelete(record: Recordable) {
    del(record.id).then(() => {
      reload();
    });
  }

  function handleSuccess() {
    reload();
  }
</script>
