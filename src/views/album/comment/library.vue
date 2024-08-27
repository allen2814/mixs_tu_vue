<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:comment:library:save']"
          >新增评论</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此评论',
                auth: ['album:comment:library:delete'],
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
    <LibraryModal @register="registerLibraryModal" @success="reload" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { libraryColumns } from '@/views/album/comment/data';
  import LibraryModal from '@/views/album/comment/components/LibraryModal.vue';
  import { useModal } from '@/components/Modal';
  import { libraryDelete, libraryList } from '@/api/album/comment';

  const [registerTable, { reload }] = useTable({
    columns: libraryColumns,
    api: libraryList,
    actionColumn: {
      width: '180px',
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
    defSort: {
      orderBy: 'album_sound_comment_library_id',
      orderType: 'desc',
    },
  });

  const [registerLibraryModal, { openModal }] = useModal();

  function handleCreate() {
    openModal(true, { isUpdate: false });
  }

  async function handleDelete(record) {
    await libraryDelete(record.album_sound_comment_library_id);
    await reload();
  }
</script>
