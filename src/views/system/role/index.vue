<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['system:role:save']">
          新增角色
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
                auth: ['system:role:update'],
                ifShow: () => {
                  return record.code !== 'superAdmin';
                },
              },
              {
                label: '菜单权限',
                icon: 'material-symbols:menu',
                onClick: handleMenu.bind(null, record),
                auth: ['system:role:menuPermission'],
                ifShow: () => {
                  return record.code !== 'superAdmin';
                },
              },
              {
                label: '数据权限',
                icon: 'material-symbols:layers-outline',
                onClick: handlePermission.bind(null, record),
                auth: ['system:role:dataPermission'],
                ifShow: () => {
                  return record.code !== 'superAdmin';
                },
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <RoleDrawer @register="registerDrawer" @success="handleSuccess" />
    <MenuDrawer @register="registerMenuDrawer" @success="handleSuccess" />
    <PermissionDrawer @register="registerPerDrawer" />
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable, useTable, TableAction } from '/@/components/Table';
  import { getRoleListByPage } from '/@/api/sys/system';

  import { useDrawer } from '/@/components/Drawer';
  import RoleDrawer from './RoleDrawer.vue';

  import { columns, searchFormSchema } from './role.data';
  import MenuDrawer from './MenuDrawer.vue';
  import PermissionDrawer from '@/views/system/role/PermissionDrawer.vue';

  const [registerDrawer, { openDrawer }] = useDrawer();
  const [registerMenuDrawer, { openDrawer: openMenuDrawer }] = useDrawer();
  const [registerPerDrawer, { openDrawer: openPerDrawer }] = useDrawer();
  const [registerTable, { reload }] = useTable({
    title: '角色列表',
    api: getRoleListByPage,
    columns,
    formConfig: {
      labelWidth: 120,
      schemas: searchFormSchema,
    },
    useSearchForm: true,
    showTableSetting: true,
    bordered: true,
    showIndexColumn: false,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: undefined,
    },
  });

  function handleCreate() {
    openDrawer(true, {
      isUpdate: false,
    });
  }

  function handleEdit(record) {
    openDrawer(true, {
      record,
      isUpdate: true,
    });
  }

  function handleMenu(record) {
    openMenuDrawer(true, { record });
  }

  function handlePermission(record) {
    openPerDrawer(true, { record });
  }

  function handleSuccess() {
    reload();
  }
</script>
