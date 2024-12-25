<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:group:save']">
          新增
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'album:group:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
              {
                label: '删除',
                color: 'error',
                onClick: handleDelete.bind(null, record),
                icon: 'ant-design:delete-outlined',
                auth: ['album:group:delete'],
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
  import { columns } from '@/views/album/group/data';
  import HandleModal from '@/views/album/group/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import { getGroupList } from '@/api/album/group';

  const [registerTable, { reload }] = useTable({
    title: '团体列表',
    columns,
    api: getGroupList,
    defSort: {
      orderBy: 'org_id',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: 180,
      fixed: 'right',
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
  function handleDelete(record: Recordable) {
    console.log('handleDelete', record);
  }
</script>
