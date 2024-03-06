<template>
  <BasicDrawer @register="registerDrawer" width="45%" title="执行日志">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
                auth: ['setting:crontab:deleteCrontabLog'],
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
  </BasicDrawer>
</template>
<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { logColumns } from '@/views/setting/crontab/data';
  import { destoryLog, logList } from '@/api/setting/crontab';

  const [registerDrawer] = useDrawerInner((e) => {
    reload({ searchInfo: { crontab_id: e.id } });
  });
  const [registerTable, { reload }] = useTable({
    title: '日志列表',
    columns: logColumns,
    api: logList,
    immediate: false,
    defSort: {
      orderBy: ['id'],
      orderType: ['desc'],
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: 120,
      fixed: 'right',
    },
  });

  function handleDelete(record: Recordable) {
    destoryLog({ ids: record.id }).then(() => {
      reload();
    });
  }
</script>
