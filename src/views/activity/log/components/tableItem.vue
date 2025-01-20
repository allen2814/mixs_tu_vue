<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '../data';

  const { api } = defineProps<{
    api: (params: any) => Promise<any>;
  }>();

  const [registerTable] = useTable({
    columns,
    api: api,
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
  });
</script>

<template>
  <BasicTable @register="registerTable" />
</template>
