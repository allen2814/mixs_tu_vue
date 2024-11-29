<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import Modal from './Modal.vue';
  import { useModal } from '@/components/Modal';
  import { deleteApi, editApi, listApi } from '@/api/rank/surge';
  import { columns } from '../data';

  const [registerAlbumTable, { reload: reload }] = useTable({
    columns,
    api: listApi,
    canResize: false,
    pagination: false,
    showTableSetting: true,
    defSort: {
      orderBy: 'sort',
      orderType: 'asc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    tableSetting: {
      redo: true,
      size: false,
    },
  });

  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }
  function handleEdit(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      record,
    });
  }
  async function handleDelete(record: Recordable) {
    const id = record?.id;
    await deleteApi(id);
    await reload();
  }

  async function sortChange(e) {
    const id = e.record?.id;
    await editApi(id, { [e.key]: e.value });
    await reload();
  }
</script>

<template>
  <BasicTable @register="registerAlbumTable" @edit-end="sortChange">
    <template #toolbar>
      <a-button type="primary" @click="handleCreate" v-auth="['album:rank:save']"> 新增 </a-button>
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '编辑',
              auth: 'album:rank:update',
              onClick: handleEdit.bind(null, record),
              icon: 'clarity:note-edit-line',
            },
            {
              label: '删除',
              color: 'error',
              onClick: handleDelete.bind(null, record),
              icon: 'ant-design:delete-outlined',
              auth: 'album:rank:delete',
            },
          ]"
        />
      </template>
    </template>
  </BasicTable>
  <Modal @register="registerModal" @success="reload" />
</template>
