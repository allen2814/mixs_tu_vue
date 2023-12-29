<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/user/agreement/data';
  import { list } from '@/api/user/agreement';

  const [registerTable] = useTable({
    title: '列表',
    showTableSetting: true,
    columns,
    api: list,
    defSort: {
      orderBy: 'user_month_alipay_user_agreement_id',
      orderType: 'desc',
    },
  });
</script>
