<script setup lang="ts">
  import { useDrawerInner, BasicDrawer } from '@/components/Drawer';
  import { useTable, BasicTable } from '@/components/Table';
  import { Card } from 'ant-design-vue';
  import { autoPaymentDetail } from '@/api/dashboard/autopayment';
  import { columns } from '../data';

  const [registerTable] = useTable({
    showIndexColumn: false,
    columns,
    customRow: (record) => {
      const style: {
        backgroundColor: string;
      } = { backgroundColor: '' };
      if (record.pay_users > 0) {
        style.backgroundColor = '#d7805b';
      }
      return { style };
    },
  });

  const [registerDrawer] = useDrawerInner();
</script>
<template>
  <BasicDrawer @register="registerDrawer" width="60%" title="详情">
    <Card>
      <BasicTable @register="registerTable" />
    </Card>
  </BasicDrawer>
</template>
