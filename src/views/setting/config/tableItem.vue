<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '重新导出',
              icon: 'mdi:restore',
              auth: ['album:audio:index'],
              ifShow: type === '3',
              onClick: handleReExport.bind(null, record),
            },
            {
              label: '下载',
              icon: 'ion:download-outline',
              auth: ['album:audio:index'],
              ifShow: type === '2',
              onClick: handleDownload.bind(null, record),
              color: 'success',
            },
            {
              label: '删除',
              icon: 'ant-design:delete-outlined',
              color: 'error',
              auth: ['album:album:delete'],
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
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns, searchSchemas } from './data';
  import { downloadByData } from '@/utils/file/download';
  import { deleteExport, downloadExport, exportApi, exportList } from '@/api/setting/config';
  import { message } from 'ant-design-vue';
  import { onMounted, onActivated } from 'vue';

  const { type } = defineProps<{
    type: string;
  }>();

  const [registerTable, { reload }] = useTable({
    columns,
    api: exportList,
    showTableSetting: true,
    rowKey: 'id',
    actionColumn: {
      ifShow: type !== '1',
      dataIndex: 'action',
      title: '操作',
    },
    searchInfo: {
      type,
    },
    useSearchForm: true,
    formConfig: {
      baseColProps: {
        span: 8,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
  });

  onActivated(() => {
    reload();
  });

  async function handleDelete(record: Recordable) {
    const { id = '' } = record;
    try {
      await deleteExport(id);
      message.success('删除成功');
      reload();
    } catch {
      message.error('删除失败');
    }
  }

  async function handleReExport(record: Recordable) {
    const { name = '', page = '', params = {} } = record;
    try {
      await exportApi({
        params,
        name,
        page,
      });
      message.success('导出成功');
      reload();
    } catch {
      message.error('导出失败');
    }
  }
  async function handleDownload(record: Recordable) {
    const { id = '' } = record;
    const data = await downloadExport(id);
    downloadByData(data, record.file_name);
  }
</script>
