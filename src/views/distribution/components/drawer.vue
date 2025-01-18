<template>
  <BasicDrawer
    @register="registerDrawer"
    title="别名列表"
    :maskClosable="false"
    width="50%"
    :loading="loading"
  >
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button v-if="isShow" type="primary" @click="handleCreate" v-auth="createAuth">
          新增
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: updateAuth,
                ifShow: isShow,
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: deleteAuth,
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
  </BasicDrawer>
  <DistributionModal
    @register="registerModal"
    @success="
      () => {
        reload();
        data.value?.reload();
      }
    "
  />
</template>
<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { columns, searchSchemas } from './data';
  import { computed, nextTick, ref } from 'vue';
  import { deleteDistribution, distributionList } from '@/api/distribution/album';
  import DistributionModal from './distributionModal.vue';
  import { useModal } from '@/components/Modal';

  const loading = ref(false);
  const data = ref();
  const [registerDrawer] = useDrawerInner(async (e) => {
    data.value = e;
    await nextTick(() => {
      reload();
    });
  });
  const isShow = computed(() => data.value?.is_use !== 1);
  const createAuth = computed(() => data.value.auth['create']);
  const updateAuth = computed(() => data.value.auth['update']);
  const deleteAuth = computed(() => data.value.auth['delete']);
  const searchInfo = computed(() => ({
    product_id: data.value?.record?.album_id,
    spread_type: data.value?.spread_type,
    is_use: data.value?.is_use,
  }));
  const [registerTable, { reload }] = useTable({
    api: distributionList,
    columns,
    immediate: false,
    searchInfo: searchInfo,
    actionColumn: {
      fixed: 'right',
      title: '操作',
      dataIndex: 'action',
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 12,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
    showTableSetting: true,
  });

  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      name: data.value?.record?.info?.name,
      product_id: data.value?.record?.album_id,
    });
  }
  function handleEdit(record) {
    openModal(true, { record, isUpdate: true });
  }
  async function handleDelete(record) {
    await deleteDistribution(record.id);
    reload();
    data.value?.reload();
  }
</script>
