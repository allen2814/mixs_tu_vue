<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:team:save']">
          新增
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'album:team:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
              {
                label: '删除',
                color: 'error',
                onClick: handleDelete.bind(null, record),
                icon: 'ant-design:delete-outlined',
                auth: ['album:team:delete'],
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <HandleModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/album/team/data';
  import { teamDelete, teamList } from '@/api/album/team';
  import HandleModal from '@/views/album/team/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';

  const [registerTable, { reload }] = useTable({
    title: '制作组列表',
    api: teamList,
    columns,
    rowKey: 'user_product_team_id',
    defSort: {
      orderBy: 'user_product_team_id',
      orderType: 'desc',
    },
    actionColumn: {
      width: 150,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });
  const [registerModal, { openModal }] = useModal();

  function handleEdit(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      record,
    });
  }
  async function handleDelete(record: Recordable) {
    await teamDelete(record.user_product_team_id);
    reload();
  }
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }

  function handleSuccess() {
    reload();
  }
</script>
