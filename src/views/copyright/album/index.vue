<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns } from './data';
  import Modal from '../conponent/Modal.vue';
  import { useModal } from '@/components/Modal';
  import { copyrightAlbumGet } from '@/api/copyright/album';

  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };

  const [registerTable, { reload }] = useTable({
    columns,
    api: copyrightAlbumGet,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    showTableSetting: true,
  });

  const [registerModal, { openModal }] = useModal();
</script>

<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'copyright:album:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <Modal
      @register="registerModal"
      @success="reload"
      type="album_id"
      path="/album/album/copyright"
    />
  </div>
</template>
