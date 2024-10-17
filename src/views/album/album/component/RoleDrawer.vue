<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="剧集角色" width="40%">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:role:save']">新增</a-button>
        <a-button type="warning" @click="handleCv" v-auth="['album:cv:index']">CV绑定</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'role-avatar'">
          <TableImage :imgList="[record.role.avatar]" :simpleShow="true" />
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['album:role:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['album:role:delete'],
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
  </BasicDrawer>
  <RoleModal @register="registerModal" @success="reload" />
  <CvModal @register="registerCvModal" />
  <RoleEditModal @register="registerRoleEditModal" @success="reload" />
</template>

<script setup lang="ts">
  import { nextTick, ref } from 'vue';
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { BasicTable, TableAction, TableImg as TableImage, useTable } from '@/components/Table';
  import { roleColumns } from '@/views/album/album/component/roleData';
  import RoleModal from '@/views/album/album/component/RoleModal.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { useModal } from '@/components/Modal';
  import { AlbumRoleDelete, albumRoleList } from '@/api/album/role';
  import CvModal from '@/views/album/album/component/CvModal.vue';
  import RoleEditModal from '@/views/album/album/component/RoleEditModal.vue';

  const albumId = ref();
  const searchInfo = {
    album_id: 0,
  };
  const [registerDrawer] = useDrawerInner((e) => {
    albumId.value = e.album_id;
    searchInfo.album_id = e.album_id;
    nextTick(() => {
      reload();
    });
  });
  const [registerTable, { reload }] = useTable({
    columns: roleColumns,
    defSort: {
      orderBy: 'sort_order',
      orderType: 'asc',
    },
    rowKey: 'role_id',
    api: albumRoleList,
    searchInfo: searchInfo,
    immediate: false,
    pagination: false,
    showTableSetting: true,
    actionColumn: {
      title: '操作',
      width: 150,
      dataIndex: 'action',
    },
  });

  const [registerModal, { openModal }] = useModal();
  const [registerCvModal, { openModal: openCvModal }] = useModal();
  const [registerRoleEditModal, { openModal: openRoleEditModal }] = useModal();

  function handleCreate() {
    openModal(true, { isUpdate: false, albumId: albumId.value });
  }
  function handleEdit(record) {
    openRoleEditModal(true, { ...record });
  }
  async function handleDelete(record) {
    await AlbumRoleDelete(record.role_id, record.album_id);
    await reload();
  }
  function handleCv() {
    openCvModal(true, { album_id: albumId.value });
  }
</script>
