<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['featured:activity:save']"
          >新增</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['featured:activity:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['featured:activity:delete'],
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
          />
        </template>
        <template v-else-if="column.key === 'image'">
          <TableImg :imgList="[record.image]" />
        </template>
      </template>
    </BasicTable>
    <HandleModal @register="registerModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable, TableImg } from '@/components/Table';
  import { columns } from '@/views/featured/activity/data';
  import HandleModal from '@/views/featured/activity/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import { bannerDelete, bannerList } from '@/api/featured/banner';

  const [registerTable, { reload }] = useTable({
    title: '活动位列表',
    columns,
    api: bannerList,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    actionColumn: {
      width: 150,
      title: '操作',
      dataIndex: 'action',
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
    await bannerDelete(record.id);
    await reload();
  }
</script>
