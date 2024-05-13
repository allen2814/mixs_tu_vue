<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['featured:category:save']"
          >新增</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '推荐位管理',
                icon: 'ic:outline-featured-play-list',
                auth: ['featured:rec:index'],
                onClick: handleRec.bind(null, record),
                color: 'success',
              },
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['featured:category:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['featured:category:delete'],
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
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/featured/category/data';
  import { listCategory } from '@/api/featured/category';

  const [registerTable] = useTable({
    title: '推荐位分类',
    columns,
    api: listCategory,
    isTreeTable: true,
    showIndexColumn: false,
    showTableSetting: true,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  function handleCreate() {
    console.log('handleCreate');
  }
  function handleEdit(record: Recordable) {
    console.log(record);
  }
  function handleDelete(record: Recordable) {
    console.log(record);
  }
  function handleRec(record: Recordable) {
    console.log(record);
  }
</script>

<style scoped lang="less"></style>
