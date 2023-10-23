<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['audio:promotion:save']"
          >添加绑定</a-button
        >
      </template>
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑绑定信息',
                onClick: handleEdit.bind(null, record),
                auth: ['audio:promotion:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此绑定',
                auth: ['audio:promotion:delete'],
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
    <PromotionDrawer @register="registerDrawer" @success="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { TableAction, useTable } from '@/components/Table';
  import { search, tableColumns } from '@/views/promotion/keyword/data';
  import { destory, list } from '@/api/promotion/keyword';
  import PromotionDrawer from '@/views/promotion/keyword/components/PromotionDrawer.vue';
  import { useDrawer } from '@/components/Drawer';

  const [registerDrawer, { openDrawer }] = useDrawer();
  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    api: list,
    title: '推广词列表',
    columns: tableColumns,
    showTableSetting: true,
    rowKey: 'novel_audio_promotion_keyword_id',
    fetchSetting: { totalField: 'pageInfo.total' },
    defSort: {
      orderBy: 'novel_audio_promotion_keyword_id',
      orderType: 'desc',
    },
    useSearchForm: true,
    formConfig: {
      baseColProps: { span: 6 },
      labelWidth: 100,
      schemas: search,
    },
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  function handleCreate() {
    openDrawer(true, {
      isUpdate: false,
    });
  }

  function handleEdit(record) {
    openDrawer(true, {
      isUpdate: true,
      record,
    });
  }

  function handleDelete(record) {
    destory(record.novel_audio_promotion_keyword_id).then(() => {
      deleteTableDataRecord(record.novel_audio_promotion_keyword_id);
    });
  }

  function handleSuccess() {
    reload();
  }
</script>
