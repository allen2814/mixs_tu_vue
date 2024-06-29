<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['user:user:save']">新增</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info-avatar'">
          <Avatar :src="record.info.avatar" :size="30" />
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['recharge:rule:update'],
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <HandleModal @register="registerModal" @update="reload" />
    <SaveModal @register="registerSaveModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns, searchFormSchema } from '@/views/user/user/data';
  import { listUser } from '@/api/user/user';
  import { Avatar } from 'ant-design-vue';
  import HandleModal from '@/views/user/user/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import SaveModal from '@/views/user/user/component/SaveModal.vue';

  const [registerTable, { reload }] = useTable({
    title: '用户列表',
    showTableSetting: true,
    columns,
    api: listUser,
    searchInfo: {
      // 是否显示用户月票
      showYp: true,
    },
    defSort: {
      orderBy: 'user_id',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 100,
      schemas: searchFormSchema,
      baseColProps: {
        xs: 24,
        sm: 12,
        md: 8,
        lg: 6,
      },
    },
  });

  const [registerModal, { openModal }] = useModal();
  const [registerSaveModal, { openModal: openSaveModal }] = useModal();
  function handleEdit(record: Recordable) {
    openModal(true, {
      ...record,
    });
  }
  function handleCreate() {
    openSaveModal(true);
  }
</script>
