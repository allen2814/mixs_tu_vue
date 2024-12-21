<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['social:story:sort:save']">
          新增分类
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'social:story:sort:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
              {
                label: '删除',
                auth: 'social:story:sort:delete',
                color: 'error',
                onClick: handleDelete.bind(null, record),
                icon: 'ant-design:delete-outlined',
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <SortModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns } from './data';
  import SortModal from './component/SortModal.vue';
  import { useModal } from '@/components/Modal';
  import { getStorySortList, storySortDelete } from '@/api/social/story_sort';

  const [registerTable, { reload }] = useTable({
    title: '分类列表',
    columns,
    isTreeTable: true,
    pagination: false,
    defaultExpandAllRows: true,
    showTableSetting: true,
    api: getStorySortList,
    defSort: {
      orderBy: ['sort_order'],
      orderType: ['desc'],
    },
    actionColumn: {
      dataIndex: 'action',
      title: '操作',
      fixed: 'right',
      width: 180,
    },
  });

  const [registerModal, { openModal }] = useModal();

  function handleCreate() {
    openModal(true, { isUpdate: false });
  }
  function handleSuccess() {
    reload();
  }
  function handleEdit(record: Recordable) {
    openModal(true, { record, isUpdate: true });
  }

  function handleDelete(record: Recordable) {
    storySortDelete(record.user_story_sort_id).then(() => {
      reload();
    });
  }
</script>
