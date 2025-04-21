<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="success" v-auth="['promotion:redeem:export']" @click="handleExport"
        >导出
      </a-button>
      <a-button type="primary" @click="handleCreate" v-auth="['promotion:redeem:save']">
        新增
      </a-button>
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              color: 'success',
              label: '记录',
              onClick: handleRecord.bind(null, record),
              icon: 'streamline:interface-content-book-page-pages-content-books-book-open',
              ifShow: String(record.status) === '2',
            },
            {
              label: '编辑',
              auth: 'promotion:redeem:update',
              onClick: handleEdit.bind(null, record),
              icon: 'clarity:note-edit-line',
            },
          ]"
        />
      </template>
    </template>
  </BasicTable>
  <Modal @register="registerModal" @success="reload" />
  <LogModal @register="registerLogModal" />
</template>

<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns, searchSchemas } from '../data';
  import { downloadByData } from '@/utils/file/download';
  import { getRedeemList, postRedeemExport } from '@/api/promotion/redeem';
  import { useModal } from '@/components/Modal';
  import Modal from './Modal.vue';
  import LogModal from './logModal.vue';

  const { activeKey } = defineProps({
    activeKey: {
      type: String,
      default: '2',
    },
  });

  const [registerModal, { openModal }] = useModal();
  const handleCreate = () => {
    openModal(true, {
      isUpdate: false,
      activeKey,
    });
  };
  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };

  const [registerLogModal, { openModal: openLogModal }] = useModal();
  const handleRecord = (record: Recordable) => {
    openLogModal(true, {
      record,
    });
  };

  const [registerTable, { getForm, reload }] = useTable({
    api: (e) => getRedeemList({ ...e, card_type: activeKey }),
    columns,
    showTableSetting: true,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    useSearchForm: true,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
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

  async function handleExport() {
    const data = await postRedeemExport({ ...getForm()?.getFieldsValue(), card_type: activeKey });
    downloadByData(data, '兑换码.xlsx');
  }
</script>
