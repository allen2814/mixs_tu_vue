<template>
  <PageWrapper :fixedHeight="true">
    <BasicTable @register="registerTable" />
  </PageWrapper>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { table } from '@/api/dashboard/analysis';
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';

  const [registerTable] = useTable({
    title: '用户数据',
    showIndexColumn: false,
    api: table,
    scroll: { y: '390px' },
    maxHeight: 400,
    canResize: false,
    defSort: {
      orderBy: 'date',
      orderType: 'desc',
    },
    columns: [
      {
        title: '日期',
        dataIndex: 'date',
      },
      {
        title: '新增用户数',
        dataIndex: 'new_users',
      },
      {
        title: '新增付费用户数',
        dataIndex: 'pay_users',
      },
      {
        title: '24小时付费转化率',
        dataIndex: 'rate_1',
        customRender: ({ value }) => `${value ?? 0}%`,
      },
      {
        title: '72小时付费转化率',
        dataIndex: 'rate_3',
        customRender: ({ value }) => `${value ?? 0}%`,
      },
      {
        title: '7日付费转化率',
        dataIndex: 'rate_7',
        customRender: ({ value }) => `${value ?? 0}%`,
      },
      {
        title: '30日付费转化率',
        dataIndex: 'rate_30',
        customRender: ({ value }) => `${value ?? 0}%`,
      },
      {
        title: '活跃用户数',
        dataIndex: 'active_users',
      },
      {
        title: '启动次数',
        dataIndex: 'launches',
      },
      {
        dataIndex: 'total_users',
        title: '总用户数',
      },
      {
        title: '订单数',
        dataIndex: 'pay_orders',
      },
      {
        title: '订单金额',
        dataIndex: 'pay_amount',
        customRender: ({ value }) => {
          return (value / 100).toFixed(2);
        },
      },
    ],
  });
</script>
