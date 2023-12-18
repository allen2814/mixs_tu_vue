<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['settlement:pay:save']"
          >添加结算</a-button
        >
      </template>
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑结算信息',
                onClick: handleEdit.bind(null, record),
                auth: ['settlement:pay:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除结算单',
                auth: ['settlement:pay:delete'],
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
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns } from '@/views/settlement/pay/data';
  import { list } from '@/api/settlement/pay';

  const [registerTable] = useTable({
    title: '结算详情',
    showTableSetting: true,
    rowKey: 'user_sub_settlement_author_cost_pay_id',
    defSort: {
      orderBy: 'user_sub_settlement_author_cost_pay_id',
      orderType: 'desc',
    },
    columns,
    api: list,
    searchInfo: {
      showUser: true,
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  function handleCreate() {}

  function handleEdit(record: Recordable) {}

  function handleDelete(record: Recordable) {}
</script>
