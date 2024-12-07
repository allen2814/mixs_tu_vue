<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="primary" @click="handleCreate" v-auth="['music:rec:save']"> 新增 </a-button>
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '编辑',
              auth: 'music:rec:update',
              onClick: handleEdit.bind(null, record),
              icon: 'clarity:note-edit-line',
            },
            {
              label: '删除',
              color: 'error',
              onClick: handleDelete.bind(null, record),
              icon: 'ant-design:delete-outlined',
              auth: ['music:rec:delete'],
            },
          ]"
        />
      </template>
    </template>
  </BasicTable>
  <Modal @register="registerModal" @success="reload" />
</template>

<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns, tabList } from '../data';
  import { deleteMusicRec, getMusicRecList } from '@/api/music/rec';
  import { useModal } from '@/components/Modal';
  import Modal from './Modal.vue';

  interface WhMap {
    width?: number;
    height?: number;
  }

  const { activeKey, whMap, categoryList } = defineProps<{
    activeKey: string;
    whMap: WhMap;
    categoryList: tabList[];
  }>();

  const [registerModal, { openModal }] = useModal();
  const handleCreate = () => {
    openModal(true, {
      isUpdate: false,
      activeKey,
      whMap,
      categoryList,
    });
  };
  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
      activeKey,
      whMap,
      categoryList,
    });
  };

  async function handleDelete(record: Recordable) {
    await deleteMusicRec(record.id);
    await reload();
  }

  const [registerTable, { reload }] = useTable({
    api: (e) => getMusicRecList({ ...e, category: activeKey }),
    columns,
    showTableSetting: true,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
  });
</script>
