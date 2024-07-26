<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <!--        <a-button type="primary" @click="handleCreate" v-auth="['album:barrage:save']"
          >新增弹幕</a-button
        >-->
        <a-button type="warning" @click="handleBatch" v-auth="['album:barrage:batch:save']"
          >批量新增</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user'">
          <div class="flex flex-col items-center">
            <Avatar :src="record.user_avatar" />
            <span>{{ record.user_name }}</span>
          </div>
        </template>

        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              /*{
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑评论信息',
                onClick: handleEdit.bind(null, record),
                auth: ['album:barrage:update'],
              },*/
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此弹幕',
                auth: ['album:barrage:delete'],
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
    <BarrageModal @register="registerModal" @success="handleSuccess" />
    <BarrageBatchModal @register="registerBatchModal" @success="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { TableAction, useTable } from '@/components/Table';
  import { ref } from 'vue';
  import { Avatar } from 'ant-design-vue';
  import { useModal } from '@/components/Modal';
  import { columns } from '@/views/album/barrage/data';
  import { deleteBarrage, getBarrageList } from '@/api/album/barrage';
  import BarrageModal from '@/views/album/barrage/components/BarrageModal.vue';
  import { searchSchemas } from '@/views/album/comment/data';
  import BarrageBatchModal from '@/views/album/barrage/components/BarrageBatchModal.vue';

  const albumId = ref();

  const [registerModal, { openModal }] = useModal();
  const [registerBatchModal, { openModal: openBatchModal }] = useModal();

  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    title: '弹幕列表',
    api: getBarrageList,
    rowKey: 'id',
    columns: columns,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    showTableSetting: true,
    showIndexColumn: false,
    searchInfo: {
      show_user: true,
    },
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
    },
  });

  function handleCreate() {
    openModal(true, { isUpdate: false, album_id: albumId.value });
  }

  function handleEdit(record) {
    openModal(true, {
      isUpdate: true,
      record,
      album_id: albumId.value,
    });
  }

  function handleDelete(record) {
    deleteBarrage(record.id).then(() => {
      deleteTableDataRecord(record.id);
    });
  }

  function handleSuccess() {
    reload();
  }

  function handleBatch() {
    openBatchModal(true);
  }
</script>
