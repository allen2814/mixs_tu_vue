<script setup lang="ts">
  import { Col, Card } from 'ant-design-vue';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import Modal from '@/views/album/rank/component/Modal.vue';
  import { useModal } from '@/components/Modal';
  import { deleteApi, editApi, listApi } from '@/api/album/rank';
  import { omit } from 'lodash-es';
  import { ItemProps } from '../data';

  const defaultProps = {
    canResize: false,
    pagination: true,
    showTableSetting: true,
    defSort: {
      orderBy: 'sort_order',
      orderType: 'asc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    tableSetting: {
      redo: true,
      size: false,
    },
  };

  const props = defineProps({
    item: {
      type: Object as PropType<ItemProps>,
      required: true,
    },
  });

  const { columns, listUrl, editUrl, deleteUrl, rowKey, title, omitArr = [] } = props.item;

  const omitDefaultProps = omit(defaultProps, omitArr);

  const [registerAlbumTable, { reload: reload }] = useTable({
    columns,
    rowKey,
    api: (params) => listApi(params, listUrl),
    ...omitDefaultProps,
  });

  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      ...props.item,
    });
  }
  function handleEdit(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      record,
      ...props.item,
    });
  }
  async function handleDelete(record: Recordable) {
    const id = record?.[rowKey];
    await deleteApi(id, deleteUrl);
    await reload();
  }

  async function sortChange(e) {
    const id = e.record?.[rowKey];
    await editApi(id, { [e.key]: e.value }, editUrl);
    await reload();
  }
</script>

<template>
  <Col :xl="12" :lg="24">
    <Card :title="title">
      <BasicTable @register="registerAlbumTable" @edit-end="sortChange">
        <template #toolbar>
          <a-button type="primary" @click="handleCreate" v-auth="['album:rank:save']">
            新增
          </a-button>
        </template>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <TableAction
              :actions="[
                {
                  label: '编辑',
                  auth: 'album:rank:update',
                  onClick: handleEdit.bind(null, record),
                  icon: 'clarity:note-edit-line',
                },
                {
                  label: '删除',
                  color: 'error',
                  onClick: handleDelete.bind(null, record),
                  icon: 'ant-design:delete-outlined',
                  auth: 'album:rank:delete',
                },
              ]"
            />
          </template>
        </template>
      </BasicTable>
    </Card>
  </Col>
  <Modal @register="registerModal" @success="reload" />
</template>
