<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['featured:cv:save']">新增</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'image_url'">
          <TableImg :imgList="[record.image_url]" />
        </template>

        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['featured:cv:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['featured:cv:delete'],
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
    <HandleModal @register="registerModal" @success="reload" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, TableAction, TableImg, useTable } from '@/components/Table';
  import { columns } from '@/views/featured/cv/data';
  import HandleModal from '@/views/featured/cv/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import { deleteCv, recCvList } from '@/api/featured/rec';

  const [registerTable, { reload }] = useTable({
    title: 'CV剧场',
    columns,
    showTableSetting: true,
    api: recCvList,
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
    },
  });

  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, { isUpdate: false });
  }

  function handleEdit(record: Recordable) {
    openModal(true, { isUpdate: true, record });
  }

  async function handleDelete(record: Recordable) {
    await deleteCv(record.id);
    reload();
  }
</script>
