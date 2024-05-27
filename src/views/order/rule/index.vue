<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="primary" @click="handleCreate" v-auth="['recharge:rule:create']"
        >新增</a-button
      >
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'type_info'">
        <div class="text-left">
          <div v-if="record.type_id == 1">
            <div>
              <span class="text-gray-400">类型: </span>
              <span><Tag color="#bc64a4">充值</Tag></span>
            </div>
            <div>
              <span class="text-gray-400">币: </span>
              <span class="whitespace-pre-wrap">{{ record.egold }}</span>
            </div>
            <div>
              <span class="text-gray-400">券: </span>
              <span class="whitespace-pre-wrap">{{ record.coupon }} </span>
            </div>
          </div>
          <div v-else>
            <div>
              <span class="text-gray-400">类型: </span>
              <span><Tag color="#e6b422">包月</Tag></span>
            </div>
            <div>
              <span class="text-gray-400">时长: </span>
              <span class="whitespace-pre-wrap">{{ record.month_time / 86400 }}天</span>
            </div>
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
              auth: ['recharge:rule:update'],
            },
            {
              label: '删除',
              icon: 'ant-design:delete-outlined',
              color: 'error',
              auth: ['recharge:rule:delete'],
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
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/order/rule/data';
  import { ruleList } from '@/api/order/rule';
  import { Tag } from 'ant-design-vue';

  const [registerTable] = useTable({
    title: '充值规则列表',
    columns,
    api: ruleList,
    showTableSetting: true,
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
