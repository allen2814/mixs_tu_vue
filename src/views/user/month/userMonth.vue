<template>
  <PageWrapper :contentBackground="true" :contentFullHeight="false">
    <div class="p-2">
      <Tabs v-model:activeKey="activeKey" type="card" @change="tabChange">
        <TabPane :tab="item.tab" v-for="item in tabList" :key="item.key" />
      </Tabs>
      <BasicTable @register="registerTable">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'user_info'">
            <div class="text-center">
              <div>
                <span class="text-gray-400">ID: </span>
                <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
              </div>
              <div>
                <span class="text-gray-400">手机号: </span>
                <span class="whitespace-pre-wrap">{{ record.name }} </span>
              </div>
              <div>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record.nickname }} </span>
              </div>
            </div>
          </template>
        </template>
      </BasicTable>
    </div>
  </PageWrapper>
</template>

<script setup lang="ts">
  import { BasicTable, SorterResult, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/user/month/data';
  import { list } from '@/api/user/month';
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { Tabs } from 'ant-design-vue';
  import { ref } from 'vue';
  import { getMonth } from '@/utils/month';

  const TabPane = Tabs.TabPane;
  const activeKey = ref(0);
  const tabList = [
    {
      tab: '有效',
      key: 0,
    },
    {
      tab: '失效',
      key: 1,
    },
    {
      tab: '当月',
      key: 2,
    },
  ];
  const searchInfo = {
    flag: 0 as number | undefined,
    date: null as string[] | null,
  };
  const [registerTable, { reload, setColumns }] = useTable({
    title: '用户列表',
    showTableSetting: true,
    columns,
    api: list,
    sortFn: (sortInfo: SorterResult) => {
      return {
        orderBy: sortInfo.field,
        orderType: sortInfo.order == 'ascend' ? 'asc' : 'desc',
      };
    },
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    searchInfo: searchInfo,
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 4,
      },
      schemas: searchSchemas,
    },
    beforeFetch: beforeFetchFn,
  });

  function tabChange(key) {
    searchInfo.flag = key;
    if (key === 1) {
      columns[4].title = '过期天数';
    } else {
      columns[4].title = '剩余天数';
    }
    if (key === 2) {
      searchInfo.flag = undefined;
      searchInfo.date = getMonth();
    }
    setColumns(columns);
    reload();
  }

  function beforeFetchFn(e) {
    if (e.user_id_name) {
      e.user_id = e.user_id_name;
      delete e.user_id_name;
    }
    return e;
  }
</script>
