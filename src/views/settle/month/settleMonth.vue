<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <ExportButton
          name="包月收益分配管理"
          page="/settle/month"
          :auth="['settle:month:export']"
          :params="getExportParams"
        />
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div v-if="record.user">
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
            </div>
          </div>
        </template>
        <template v-if="column.key === 'day_ratio'">
          <div class="text-center">
            {{ parseInt(record.day_ratio * 100) + '%' }}
          </div>
        </template>
        <template v-if="column.key === 'order'">
          <div class="text-center" v-if="record.recharge">
            <div>
              <span class="text-gray-400">订单号: </span>
              <span class="whitespace-pre-wrap">{{ record.recharge.sn }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">支付方式: </span>
                <span class="whitespace-pre-wrap">{{ payText[record.recharge.pay_type] }} </span>
              </a>
            </div>
            <div>
              <span class="text-gray-400">订单金额: </span>
              <span class="whitespace-pre-wrap"
                >{{ (record.recharge.money / 100).toFixed(2) }}元</span
              >
            </div>
            <div>
              <span class="text-gray-400">支付时间: </span>
              <span class="whitespace-pre-wrap">{{ dateFormat(record.recharge.pay_time) }}</span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/settle/month/data';
  import { incomeList } from '@/api/settle/earnings';
  import dayjs from 'dayjs';
  import ExportButton from '@/views/setting/config/components/exportButton.vue';
  import { computed } from 'vue';

  const payText = {
    1: '微信',
    2: '微信扫码',
    3: '支付宝',
    4: '苹果内购',
  };

  const [registerTable, { getRawDataSource, getForm }] = useTable({
    title: '包月收益分配管理',
    showTableSetting: true,
    columns,
    useSearchForm: true,
    api: incomeList,
    rowKey: 'statement_month_income_id',
    formConfig: {
      labelWidth: 120,
      schemas: searchSchemas,
      baseColProps: {
        span: 6,
      },
    },
    beforeFetch: (params) => {
      const { field, order, ...res } = params;
      if (field && order) {
        res.orderBy = field;
        res.orderType = order === 'ascend' ? 'asc' : 'desc';
      }
      return res;
    },
    showSummary: true,
    summaryFunc: () => {
      const res = getRawDataSource();
      return [
        {
          _index: '合计',
          ...(res.sum ?? {}),
        },
      ];
    },
    defSort: {
      orderBy: 'statement_month_income_id',
      orderType: 'desc',
    },
  });

  const getExportParams = computed(() => {
    const formValues = getForm().getFieldsValue();
    return formValues;
  });

  function dateFormat(date: number) {
    return dayjs(date * 1000).format('YYYY-MM-DD HH:mm:ss');
  }
</script>
