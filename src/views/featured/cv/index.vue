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
      </template>
    </BasicTable>
    <HandleModal @register="registerModal" @success="reload" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, TableImg, useTable } from '@/components/Table';
  import { columns } from '@/views/featured/cv/data';
  import HandleModal from '@/views/featured/cv/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import { recCvList } from '@/api/featured/rec';

  const [registerTable, { reload }] = useTable({
    title: 'CV剧场',
    columns,
    showTableSetting: true,
    api: recCvList,
    actionColumn: {
      width: 80,
      title: '操作',
      dataIndex: 'action',
    },
  });

  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, { isUpdate: false });
  }
</script>
