<template>
  <PageWrapper :contentBackground="true" :contentFullHeight="false">
    <div class="p-2">
      <Tabs v-model:activeKey="activeKey" type="card" @change="tabChange">
        <TabPane key="1" tab="有效">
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
        </TabPane>
        <TabPane key="2" tab="失效">
          <BasicTable @register="registerTable2">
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
        </TabPane>
      </Tabs>
    </div>
  </PageWrapper>
</template>

<script setup lang="ts">
  import { BasicTable, SorterResult, useTable } from '@/components/Table';
  import { columns } from '@/views/user/month/data';
  import { list } from '@/api/user/month';
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { Tabs } from 'ant-design-vue';

  const TabPane = Tabs.TabPane;

  const [registerTable] = useTable({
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
    searchInfo: { flag: 0 },
  });

  const [registerTable2] = useTable({
    title: '用户列表',
    showTableSetting: true,
    columns,
    api: list,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    searchInfo: { flag: 1 },
  });
</script>
