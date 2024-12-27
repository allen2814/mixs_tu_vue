<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate">添加模块</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                color: 'success',
                label: '安装数据',
                icon: 'clarity:install-line',
                tooltip: '安装模块',
                onClick: handleInstall.bind(null, record),
                auth: ['setting:module:install'],
                ifShow: () => {
                  return !(record.name == 'System' || record.name == 'Setting');
                },
              },
              {
                label: record.enabled ? '停用' : '启用',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑模块状态',
                onClick: handleEdit.bind(null, record),
                auth: ['setting:module:status'],
                ifShow: () => {
                  return !(record.name == 'System' || record.name == 'Setting');
                },
              },

              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此模块',
                auth: ['setting:module:delete'],
                ifShow: () => {
                  return !(record.name == 'System' || record.name == 'Setting');
                },
                popConfirm: {
                  title: '是否确认删除 ' + record.label,
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <ModuleDrawer @register="registerDrawer" @success="handelSuccess" />
  </div>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { TableAction, useTable } from '@/components/Table';
  import { changeStatus, destroy, install, list } from '@/api/setting/module';
  import { columns } from '@/views/setting/module/data';
  import ModuleDrawer from '@/views/setting/module/components/ModuleDrawer.vue';
  import { useDrawer } from '@/components/Drawer';

  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    rowKey: 'name',
    title: '模块列表',
    api: list,
    columns: columns,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  const [registerDrawer, { openDrawer }] = useDrawer();

  function handleCreate() {
    openDrawer(true);
  }

  function handleEdit(record) {
    changeStatus({ name: record.name, status: !record.enabled }).then(() => {
      reload();
    });
  }

  function handleDelete(record) {
    destroy(record.name).then(() => {
      deleteTableDataRecord(record.name);
    });
  }

  function handelSuccess() {
    reload();
  }

  function handleInstall(record) {
    install(record.name);
  }
</script>
