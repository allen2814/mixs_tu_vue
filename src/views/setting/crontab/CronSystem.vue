<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['setting:crontab:save']"
          >新增任务</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '执行一次',
                icon: 'ion:caret-forward-circle-outline',
                onClick: handleRun.bind(null, record),
                auth: ['setting:crontab:run'],
              },
              {
                label: '日志',
                icon: 'tabler:history-toggle',
                onClick: handleLog.bind(null, record),
              },
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                onClick: handleUpdate.bind(null, record),
                auth: ['setting:crontab:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
                auth: ['setting:crontab:delete'],
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <CrontabModal @register="registerModal" @success="handleSuccess" />
    <CrontabLogDrawer @register="registerDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns, customColumns, searchSchemas } from '@/views/setting/crontab/data';
  import { destory, index, run } from '@/api/setting/crontab';
  import CrontabModal from '@/views/setting/crontab/component/CrontabModal.vue';
  import { useModal } from '@/components/Modal';
  import CrontabLogDrawer from '@/views/setting/crontab/component/CrontabLogDrawer.vue';
  import { useDrawer } from '@/components/Drawer';
  import { computed } from 'vue';

  const { activeKey } = defineProps({
    activeKey: { type: String },
  });

  const isSystem = computed(() => !!(activeKey === 'custom'));

  const useConfig = computed(() => {
    return {
      title: `${isSystem.value ? '剧集' : '系统'}任务列表`,
      columns: isSystem.value ? customColumns : columns,
      useSearchForm: isSystem,
      formConfig: isSystem.value
        ? {
            labelWidth: 80,
            baseColProps: {
              span: 6,
            },
            schemas: searchSchemas,
          }
        : {},
    };
  });

  const [registerTable, { reload }] = useTable({
    ...useConfig.value,
    api: index,
    showTableSetting: true,
    searchInfo: {
      crontab_type: activeKey,
    },
    defSort: {
      orderBy: ['id'],
      orderType: ['desc'],
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: 300,
      fixed: 'right',
    },
  });

  const [registerModal, { openModal }] = useModal();
  const [registerDrawer, { openDrawer }] = useDrawer();
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      isSystem: isSystem.value,
    });
  }
  function handleUpdate(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      isSystem: isSystem.value,
      record,
    });
  }

  function handleDelete(record: Recordable) {
    destory({ ids: record.id }).then(() => {
      reload();
    });
  }
  function handleSuccess() {
    reload();
  }
  function handleRun(record: Recordable) {
    run({ id: record.id });
  }
  function handleLog(record: Recordable) {
    openDrawer(true, { id: record.id });
  }
</script>
