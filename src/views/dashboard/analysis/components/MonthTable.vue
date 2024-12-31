<template>
  <BasicTable @register="register" />
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { list } from '@/api/dashboard/month';

  const [register] = useTable({
    showIndexColumn: false,
    api: list,
    canResize: false,
    maxHeight: 300,
    scroll: { y: '330px' },
    defSort: {
      orderBy: 'date',
      orderType: 'desc',
    },
    columns: [
      {
        dataIndex: 'date',
        title: '日期',
      },
      {
        title: '开通',
        dataIndex: 'agreement_user',
      },
      {
        title: '流失',
        dataIndex: 'close_user',
      },
      {
        title: '开通-流失',
        dataIndex: 'net',
        customRender: ({ record }) => {
          return record.agreement_user - record.close_user;
        },
      },
      {
        title: '毛利',
        dataIndex: 'earnings_money',
        customRender: ({ value }) => {
          return (value / 100).toFixed(2);
        },
      },
    ],
  });
</script>
