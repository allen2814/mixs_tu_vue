<template>
  <div class="p-2">
    <BasicTable @register="registerTable" @edit-end="handleCol">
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
  import { useModal } from '@/components/Modal';
  import { changeStatus, deletecv, getcvList } from '@/api/album/cv';
  import { columns, searchSchemas } from '@/views/album/cv/data';
  import HandleModal from '@/views/album/cv/component/HandleModal.vue';

  const [registerTable, { reload }] = useTable({
    title: 'CV列表',
    columns,
    api: getcvList,
    defSort: {
      orderBy: 'cv_id',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: 180,
      fixed: 'right',
    },
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 100,
      schemas: searchSchemas,
      baseColProps: {
        xs: 24,
        sm: 24,
        md: 12,
        lg: 12,
        xl: 8,
        xxl: 6,
      },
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
  async function handleDelete(record: Recordable) {
    await deletecv(record.cv_id);
    reload();
  }
  async function handleCol({ record, key, value }) {
    await changeStatus(record.cv_id, { [key]: value });
    reload();
  }
</script>
