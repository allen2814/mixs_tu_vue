<template>
  <PageWrapper :contentBackground="true" :contentFullHeight="false">
    <div class="p-2">
      <Tabs v-model:activeKey="activeKey" type="card" @change="tabChange">
        <TabPane key="1" tab="有效">
          <BasicTable @register="registerTable" />
        </TabPane>
        <TabPane key="2" tab="失效">
          <BasicTable @register="registerTable2" />
        </TabPane>
      </Tabs>
    </div>
  </PageWrapper>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/user/month/data';
  import { list } from '@/api/user/month';
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { Tabs } from 'ant-design-vue';
  import { reactive, ref } from 'vue';

  const TabPane = Tabs.TabPane;
  const activeKey = ref('1');
  const searchInfo = reactive({ type: 30, flag: 1 });
  const [registerTable, { reload }] = useTable({
    title: '用户列表',
    showTableSetting: true,
    columns,
    api: list,
    defSort: {
      orderBy: 'monthid',
      orderType: 'desc',
    },
    searchInfo: { type: 30, flag: 1 },
  });

  const [registerTable2] = useTable({
    title: '用户列表',
    showTableSetting: true,
    columns,
    api: list,
    defSort: {
      orderBy: 'monthid',
      orderType: 'desc',
    },
    searchInfo: { type: 30, flag: 2 },
  });
</script>
