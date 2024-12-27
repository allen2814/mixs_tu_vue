<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <Button type="primary" @click="handleCreate" v-auth="['music:album:save']"> 新增 </Button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'music:album:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
              {
                label: '删除',
                color: 'error',
                onClick: handleDelete.bind(null, record),
                icon: 'ant-design:delete-outlined',
                auth: 'music:album:delete',
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <Modal @register="registerModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { Button, message } from 'ant-design-vue';
  import { columns } from './data';
  import Modal from './component/Modal.vue';
  import { useModal } from '@/components/Modal';
  import { deleteMusicAlbum, getMusicAlbumList } from '@/api/music/album';

  const handleCreate = () => {
    openModal(true, {
      isUpdate: false,
    });
  };
  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };
  const handleDelete = async (record: Recordable) => {
    const res = await deleteMusicAlbum(record.id);
    if (res) {
      message.success('删除成功');
      reload();
    }
  };

  const [registerTable, { reload }] = useTable({
    columns,
    api: getMusicAlbumList,
    defSort: {
      orderBy: 'created_at',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: '20%',
    },
    pagination: true,
    showTableSetting: true,
  });

  const [registerModal, { openModal }] = useModal();
</script>
