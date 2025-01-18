<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns, searchSchemas } from '../album/data';
  import Modal from './Modal.vue';
  import reModal from './reviewModal.vue';
  import { useModal } from '@/components/Modal';
  import { computed } from 'vue';

  const { activeKey, api } = defineProps<{
    activeKey: string;
    path: string;
    api: (params: any) => Promise<any>;
    type: number;
    auth: string[];
  }>();

  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };

  const handleReview = (record: Recordable) => {
    reOpen(true, {
      record,
    });
  };

  const columnComputed = computed(() => {
    // 后续加故事时使用
    return columns;
  });

  const [registerTable, { reload }] = useTable({
    columns: columnComputed,
    api: api,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    showTableSetting: true,
    useSearchForm: false,
    searchInfo: {
      show_type: activeKey,
    },
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
  });
  const [registerModal, { openModal }] = useModal();
  const [reviewModal, { openModal: reOpen }] = useModal();
</script>

<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '查看文件',
              auth: auth,
              onClick: handleReview.bind(null, record),
              icon: 'clarity:eye-show-line',
              color: 'warning',
              disabled: !record.copyright_file,
            },
            {
              label: '编辑',
              auth: auth,
              onClick: handleEdit.bind(null, record),
              icon: 'clarity:note-edit-line',
            },
          ]"
        />
      </template>
    </template>
  </BasicTable>
  <Modal @register="registerModal" @success="reload" :path="path" :type="type" />
  <reModal @register="reviewModal" />
</template>
