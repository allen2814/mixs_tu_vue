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
        <a-button type="success" v-auth="['promotion:code:export']" @click="handleExport"
          >导出
        </a-button>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { Upload } from 'ant-design-vue';
  import { UploadRequestOption } from 'ant-design-vue/lib/vc-upload/interface';
  import { codeExport, codeImport, codeList } from '@/api/promotion/code';
  import { columns, searchSchemas } from '@/views/promotion/code/data';
  import { downloadByData } from '@/utils/file/download';
  import { ref } from 'vue';

  const fetchParams = ref();
  const [registerTable, { reload }] = useTable({
    api: codeList,
    columns,
    showTableSetting: true,
    defSort: {
      orderBy: 'user_card_exchange_code_id',
      orderType: 'desc',
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
    beforeFetch: handleSearchInfoFn,
  });

  async function customRequest(info: UploadRequestOption<any>) {
    //@ts-ignore
    await codeImport({
      file: info.file,
      name: 'file',
    });
    await reload();
  }

  function handleSearchInfoFn(e) {
    fetchParams.value = e;
  }

  async function handleExport() {
    const data = await codeExport(fetchParams.value);
    downloadByData(data, '兑换码.xlsx');
  }
</script>
