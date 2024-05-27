<template>
  <BasicTable @register="registerTable" />
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/order/recharge/data';
  import { rechargeList } from '@/api/order/recharge';

  const [registerTable] = useTable({
    title: '充值列表',
    columns,
    showTableSetting: true,
    api: rechargeList,
  });
</script>

<style scoped lang="less"></style>
