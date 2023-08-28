<template>
  <PageWrapper dense contentFullHeight fixedHeight contentClass="flex">
    <DeptTree class="w-1/4 xl:w-1/5" @select="handleSelect" />
    <BasicTable @register="registerTable" class="w-3/4 xl:w-4/5" :searchInfo="searchInfo">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['system:user:save']"
          >新增账号</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'avatar'">
          <Avatar :src="record.avatar || 'avatar.png'" />
        </template>
        <template v-else-if="column.key === 'status'">
          <Switch
            checkedValue="1"
            unCheckedValue="2"
            :checked="record.status === 1"
            @change="changeStatus($event, record.id)"
          />
        </template>
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑用户资料',
                onClick: handleEdit.bind(null, record),
                auth: ['system:user:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此账号',
                auth: ['system:user:delete'],
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
            :dropDownActions="[
              {
                label: '更新缓存',
                auth: ['system:user:cache'],
                onClick: handleCache.bind(null, record),
              },
              {
                label: '重置密码',
                auth: ['system:user:initUserPassword'],
                popConfirm: {
                  title: '确定将该用户密码重置为 123456 吗？',
                  confirm: handlePassword.bind(null, record),
                },
              },
              {
                label: '设置首页',
                auth: ['system:user:homePage'],
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <AccountModal @register="registerModal" @success="handleSuccess" />
  </PageWrapper>
</template>
<script lang="ts" setup>
  import { reactive } from 'vue';

  import { BasicTable, useTable, TableAction } from '/@/components/Table';
  import {
    getAccountList,
    resetPassword,
    setAccountStatus,
    userCache,
    userDel,
  } from '/@/api/demo/system';
  import { PageWrapper } from '/@/components/Page';
  import DeptTree from './DeptTree.vue';

  import { useModal } from '/@/components/Modal';
  import AccountModal from './AccountModal.vue';

  import { columns, searchFormSchema } from './data';
  import { Avatar, Switch } from 'ant-design-vue';

  const [registerModal, { openModal }] = useModal();
  const searchInfo = reactive({});
  const [registerTable, { reload, updateTableDataRecord }] = useTable({
    title: '账号列表',
    api: getAccountList,
    rowKey: 'id',
    columns,
    formConfig: {
      labelWidth: 120,
      schemas: searchFormSchema,
      autoSubmitOnEnter: true,
    },
    useSearchForm: true,
    showTableSetting: true,
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }

  function handleEdit(record) {
    openModal(true, {
      record,
      isUpdate: true,
    });
  }

  async function handleDelete(record) {
    await userDel({ ids: [record.id] });
    reload();
  }

  function handleSuccess({ isUpdate, values }) {
    if (isUpdate) {
      // 演示不刷新表格直接更新内部数据。
      // 注意：updateTableDataRecord要求表格的rowKey属性为string并且存在于每一行的record的keys中
      const result = updateTableDataRecord(values.id, values);
      console.log(result);
    } else {
      reload();
    }
  }

  function handleSelect(deptId = '') {
    searchInfo.dept_id = deptId;
    reload();
  }

  function changeStatus(status, id) {
    setAccountStatus({ id, status });
  }

  function handleCache(record) {
    userCache({ id: record.id });
  }

  function handlePassword(record) {
    resetPassword({ id: record.id });
  }
</script>
