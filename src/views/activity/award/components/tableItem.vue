<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns, searchSchemas } from '../data';
  import { computed } from 'vue';
  import Modal from './modal.vue';
  import { useModal } from '@/components/Modal';
  import { deleteAward } from '@/api/activity/award';

  const { api } = defineProps<{
    api: (params: any) => Promise<any>;
  }>();

  const [registerModal, { openModal }] = useModal();

  const columnComputed = computed(() => {
    return columns;
  });

  const [registerTable, { reload }] = useTable({
    columns: columnComputed,
    api: api,
    showTableSetting: true,
    useSearchForm: true,
    actionColumn: {
      fixed: 'right',
      title: '操作',
      dataIndex: 'action',
    },
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
  });

  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }
  function handleEdit(record) {
    openModal(true, { record, isUpdate: true });
  }
  async function handleDelete(record) {
    await deleteAward(record.id);
    reload();
  }
</script>

<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="primary" @click="handleCreate" v-auth="['activity:award:save']">
        新增
      </a-button>
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '编辑',
              icon: 'ant-design:edit-outlined',
              onClick: handleEdit.bind(null, record),
              auth: ['activity:award:update'],
            },
            {
              label: '删除',
              icon: 'ant-design:delete-outlined',
              color: 'error',
              auth: ['activity:award:delete'],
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
  <Modal @register="registerModal" @success="reload" />
</template>
