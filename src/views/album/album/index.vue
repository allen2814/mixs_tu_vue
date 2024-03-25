<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:album:save']">新增</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info-cover'">
          <TableImg :imgList="[record.info.cover]" />
        </template>
        <template v-if="column.key === 'info-tags'">
          <Tag
            v-for="(name, index) in record.info.tags.split(',')"
            :key="index"
            color="#2db7f5"
            class="!mr-2 mt-1"
          >
            {{ name }}
          </Tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['system:attachment:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['system:attachment:delete'],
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

    <AlbumModal @register="registerModal" @ok="handleSubmit" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, TableImg, useTable } from '@/components/Table';
  import { columns } from '@/views/album/album/data';
  import { deleteAlbum, listAlbums } from '@/api/album/album';
  import { Tag } from 'ant-design-vue';
  import { useModal } from '@/components/Modal';
  import AlbumModal from '@/views/album/album/component/AlbumModal.vue';

  const [registerTable, { reload }] = useTable({
    title: '剧集列表',
    columns,
    api: listAlbums,
    showTableSetting: true,
    rowKey: 'album_id',
    defSort: {
      orderBy: ['album_id'],
      orderType: ['desc'],
    },
    actionColumn: {
      dataIndex: 'action',
      title: '操作',
      width: 200,
      fixed: 'right',
    },
  });

  const [registerModal, { openModal }] = useModal();

  function handleEdit(record) {
    openModal(true, { isUpdate: true, record });
  }

  function handleDelete(record) {
    deleteAlbum(record.album_id).then(() => {
      reload();
    });
  }

  function handleSubmit() {
    reload();
  }

  function handleCreate() {
    openModal(true, { isUpdate: false });
  }
</script>
