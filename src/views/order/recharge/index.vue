<template>
  <div class="p-2">
    <Card :tab-list="tabList" @tab-change="handleTabChange">
      <template #customTab="item">
        <span>
          {{ item.tab }}
        </span>
      </template>
      <BasicTable @register="registerTable">
        <template #toolbar>
          <Tag class="text-xl" color="#f50">
            合计金额:
            <span class="text-2xl">{{ sumTotal }}</span>
            元
          </Tag>
        </template>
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
                <a @click="handleDrawer(record)">
                  <span class="text-gray-400">昵称: </span>
                  <span class="whitespace-pre-wrap">{{ record.nickname }} </span>
                </a>
              </div>
              <div>
                <span class="text-gray-400">IP: </span>
                <span class="whitespace-pre-wrap">{{ record.ip }} </span>
              </div>
              <div>
                <span class="whitespace-pre-wrap">{{ record.ip_address }} </span>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'total'">
            <div class="text-center">
              <div>
                <span class="text-gray-400">累计次数: </span>
                <span class="whitespace-pre-wrap">{{ record.user_recharge_count }}</span>
              </div>
              <div>
                <span class="text-gray-400">累计金额: </span>
                <span class="whitespace-pre-wrap"
                  >{{ (record.user_recharge_amount / 100).toFixed(2) }}
                </span>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'rule_description'">
            <div class="text-center">
              <div>
                <span class="text-gray-400">ID: </span>
                <span class="whitespace-pre-wrap">{{ record.rule_id }}</span>
              </div>
              <div>
                <span class="text-gray-400">描述: </span>
                <span class="whitespace-pre-wrap">{{ record.rule.description }} </span>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'charge_info'">
            <div class="text-center">
              <div v-if="record.charge_type == 1">
                <div>
                  <span class="text-gray-400">币: </span>
                  <span class="whitespace-pre-wrap">{{ record.egold }}</span>
                </div>
                <div>
                  <span class="text-gray-400">券: </span>
                  <span class="whitespace-pre-wrap">{{ record.coupon }} </span>
                </div>
              </div>
              <div v-else>
                <span class="text-gray-400">时长: </span>
                <span class="whitespace-pre-wrap" v-if="record.rule.type_id == 5">
                  {{ record.day_time }}
                  {{
                    record.day_type == 1
                      ? '天'
                      : record.day_type == 2
                        ? '小时'
                        : record.day_type == 3
                          ? '分钟'
                          : '秒'
                  }}
                </span>
                <span class="whitespace-pre-wrap" v-else>{{ record.month_time / 86400 }}天</span>
              </div>
            </div>
          </template>
        </template>
      </BasicTable>
    </Card>
    <ListDrawer @register="registerDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchFormSchema } from '@/views/order/recharge/data';
  import { rechargeList } from '@/api/order/recharge';
  import { onMounted, reactive, ref } from 'vue';
  import { Card, Tag } from 'ant-design-vue';
  import ListDrawer from '@/views/order/recharge/component/ListDrawer.vue';
  import { useDrawer } from '@/components/Drawer';

  const tabList = [
    {
      tab: '普通充值',
      key: 0,
    },
    {
      tab: 'SVIP充值',
      key: 1,
    },
  ];

  const searchInfo = reactive({
    is_svip: 0,
  });
  onMounted(() => {
    reload();
  });
  const sumTotal = ref(0);
  const [registerTable, { getRawDataSource, reload }] = useTable({
    showIndexColumn: false,
    title: '充值列表',
    columns,
    showTableSetting: true,
    api: rechargeList,
    rowKey: 'id',
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    canResize: false,
    useSearchForm: true,
    searchInfo,
    immediate: false,
    scroll: {
      x: 1200,
    },
    formConfig: {
      labelWidth: 120,
      schemas: searchFormSchema,
      baseColProps: {
        xs: 24,
        sm: 12,
        md: 8,
        lg: 6,
      },
    },
    afterFetch: handleAfterFetch,
  });
  const [registerDrawer, { openDrawer }] = useDrawer();

  function handleAfterFetch() {
    const data = getRawDataSource();
    sumTotal.value = Number((data.sumTotal / 100).toFixed(2));
  }

  function handleDrawer(record: Recordable) {
    openDrawer(true, {
      ...record,
    });
  }

  function handleTabChange(e) {
    searchInfo.is_svip = e;
    reload();
  }
</script>
