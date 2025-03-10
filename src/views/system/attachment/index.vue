<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'url'">
          <TableImage
            :imgList="[attachUrl(record.url, storageModeEnum[record.storage_mode + 's'])]"
          />
        </template>
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '下载',
                icon: 'clarity:download-line',
                onClick: handleDownload.bind(null, record),
                auth: ['system:attachment:update'],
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
                auth: ['system:attachment:delete'],
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableImg as TableImage, useTable, TableAction } from '@/components/Table';
  import { columns } from '@/views/system/attachment/data';
  import { attachmentDelete, list } from '@/api/sys/attachment';
  import { attachUrl } from '@/utils/helper/uploadHelper';
  import { storageModeEnum } from '@/enums/uploadEnum';
  import { useMessage } from '@/hooks/web/useMessage';
  import { downloadByData, downloadByOnlineUrl } from '@/utils/file/download';
  import { download } from '@/api/sys/upload';
  import { message } from 'ant-design-vue';

  const [registerTable, { reload }] = useTable({
    columns,
    api: list,
    defSort: {
      orderBy: ['id'],
      orderType: ['desc'],
    },
    actionColumn: {
      width: 200,
      fixed: 'right',
      title: '操作',
      dataIndex: 'action',
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: [
        {
          field: 'object_name',
          label: '文件名',
          component: 'Input',
        },
        {
          field: 'origin_name',
          label: '原文件名',
          component: 'Input',
        },
      ],
    },
  });
  const { createMessage } = useMessage();
  function handleDownload(record) {
    let storeMode = storageModeEnum[record.storage_mode + 's'];
    let url = attachUrl(record.url, storeMode);
    try {
      if (storeMode === 'LOCAL') {
        download('/system/downloadById?id=' + record.id).then((res) => {
          downloadByData(res, record.object_name);
        });
      } else {
        downloadByOnlineUrl(url, record.object_name);
      }
    } catch (error) {
      createMessage.error('文件下载失败');
    }
  }

  async function handleDelete(record) {
    const res = await attachmentDelete({ ids: [record.id] });
    if (res) {
      message.success('删除成功');
      reload();
    }
  }
</script>
