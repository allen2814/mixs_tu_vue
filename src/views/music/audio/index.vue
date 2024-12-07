<template>
  <div class="p-2">
    <BasicTable @register="registerTable" @edit-end="sortChange">
      <template #toolbar>
        <Button type="primary" @click="handleCreate" v-auth="['music:audio:save']"> 新增 </Button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'music:audio:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
              {
                label: '删除',
                color: 'error',
                onClick: handleDelete.bind(null, record),
                icon: 'ant-design:delete-outlined',
                auth: 'music:audio:delete',
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <Modal @register="registerModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { Button, message } from 'ant-design-vue';
  import { columns } from './data';
  import Modal from './component/Modal.vue';
  import { deleteMusicAudio, getMusicAudioList } from '@/api/music/audio';
  import { useModal } from '@/components/Modal';

  const sortChange = (e) => {
    console.log(e, 'es');
  };
  const handleCreate = () => {
    openModal(true, {
      isUpdate: false,
    });
  };
  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };
  const handleDelete = async (record: Recordable) => {
    const res = await deleteMusicAudio(record.id);
    if (res) {
      message.success('删除成功');
      reload();
    }
  };

  const [registerTable, { reload }] = useTable({
    columns,
    api: getMusicAudioList,
    defSort: {
      orderBy: 'created_at',
      orderType: 'desc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    pagination: true,
    showTableSetting: true,
    afterFetch: (data) => {
      const newData = data.map((item: any) => {
        if (!item?.singers || !Array.isArray(item?.singers)) {
          return item;
        }
        return {
          ...item,
          singers: item?.singers.map((it: any) => it.name),
          singers_id: item?.singers.map((it: any) => it.id),
        };
      });
      return newData;
    },
  });

  const [registerModal, { openModal }] = useModal();
</script>
