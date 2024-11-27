<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['user:user:save']">新增</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'restoreNickname'">
          <Button @click="handleRestore(record)" v-if="record.is_recover">恢复</Button>
        </template>
        <template v-if="column.key === 'ip'">
          <div class="text-center" v-if="record.info">
            <div>
              <span class="whitespace-pre-wrap">{{ record.info.ip }}</span>
            </div>
            <div>
              <span class="whitespace-pre-wrap">{{ record.ip_address }}</span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['user:user:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['user:user:delete'],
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
    <HandleModal @register="registerModal" @update="reload" />
    <SaveModal @register="registerSaveModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns, searchFormSchema } from '@/views/user/user/data';
  import { deleteUser, listUser, restoreNickname } from '@/api/user/user';
  import HandleModal from '@/views/user/user/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import SaveModal from '@/views/user/user/component/SaveModal.vue';
  import { message, Button } from 'ant-design-vue';

  const [registerTable, { reload }] = useTable({
    title: '用户列表',
    showTableSetting: true,
    columns,
    rowKey: 'user_id',
    api: listUser,
    searchInfo: {
      // 是否显示用户月票
      showYp: true,
      showCoupon: true,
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
  async function handleDelete(record: Recordable) {
    await deleteUser(record.user_id);
    reload();
  }
  const handleRestore = async (record) => {
    const res = await restoreNickname(record.user_id);
    if (res) {
      message.success('恢复成功');
      reload();
    }
  };
</script>
