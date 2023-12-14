<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['settlement:channel:save']"
          >添加渠道</a-button
        >
      </template>
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑书单信息',
                onClick: handleEdit.bind(null, record),
                auth: ['settlement:channel:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此书单',
                auth: ['settlement:channel:delete'],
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
    <ChannelDrawer @register="registerDrawer" @success="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/settlement/channel/data';
  import { destroy, list } from '@/api/settlement/channel';
  import ChannelDrawer from '@/views/settlement/channel/components/ChannelDrawer.vue';
  import { useDrawer } from '@/components/Drawer';

  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    title: '渠道列表',
    columns,
    api: list,
    rowKey: 'novel_audio_promotion_channel_id',
    showTableSetting: true,
    defSort: {
      orderBy: 'novel_audio_promotion_channel_id',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  const [registerDrawer, { openDrawer }] = useDrawer();

  function handleCreate() {
    openDrawer(true, {
      isUpdate: false,
    });
  }

  function handleEdit(record: Recordable) {
    openDrawer(true, {
      isUpdate: true,
      record,
    });
  }

  function handleDelete(record: Recordable) {
    destroy(record.novel_audio_promotion_channel_id).then(() => {
      deleteTableDataRecord(record.novel_audio_promotion_channel_id);
    });
  }

  function handleSuccess({ isUpdate, values }) {
    /*if (isUpdate) {
      updateTableDataRecord(values.id, values);
    } else {*/
    reload();
    // }
  }
</script>
