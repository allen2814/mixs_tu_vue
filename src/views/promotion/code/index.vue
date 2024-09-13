<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <Upload
          v-bind="$attrs"
          :custom-request="customRequest"
          accept=".xlsx"
          maxCount="1"
          fileList="[]"
        >
          <a-button type="warning" v-auth="['promotion:code:import']">导入</a-button>
        </Upload>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { Upload } from 'ant-design-vue';
  import { UploadRequestOption } from 'ant-design-vue/lib/vc-upload/interface';
  import { codeImport, codeList } from '@/api/promotion/code';
  import { columns } from '@/views/promotion/code/data';

  const [registerTable, { reload }] = useTable({
    api: codeList,
    columns,
    showTableSetting: true,
    defSort: {
      orderBy: 'user_card_exchange_code_id',
      orderType: 'desc',
    },
  });

  async function customRequest(info: UploadRequestOption<any>) {
    //@ts-ignore
    await codeImport({
      file: info.file,
      name: 'file',
    });
    await reload();
  }
</script>
