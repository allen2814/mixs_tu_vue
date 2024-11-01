<script setup lang="ts">
  import { useDrawerInner, BasicDrawer } from '@/components/Drawer';
  import { useTable, BasicTable } from '@/components/Table';
  import { Card } from 'ant-design-vue';
  import { columns } from '../data';

  const [registerDrawer] = useDrawerInner((e) => {
    console.log(e, 'e');
  });
  const [registerTable, { reload }] = useTable({
    // title,
    // api: rankAlbumList,
    showIndexColumn: false,
    columns,
    sortFn: (sortInfo) => {
      return {
        orderBy: sortInfo.field,
        orderType: sortInfo.order,
      };
    },
    defSort: {
      orderBy: 'heat_value',
      orderType: 'descend',
    },
    customRow: (record) => {
      const style: {
        backgroundColor: string;
      } = { backgroundColor: '' };
      if (record.pay_users > 0) {
        style.backgroundColor = '#d7805b';
      }
      return { style };
    },
    // useSearchForm: true,
    // formConfig: {
    //   labelWidth: 80,
    //   baseColProps: {
    //     span: 6,
    //   },
    // schemas: searchSchemas,
    // },
  });
</script>
<template>
  <BasicDrawer @register="registerDrawer" width="60%" title="详情">
    <Card>
      <BasicTable @register="registerTable" />
    </Card>
  </BasicDrawer>
</template>
