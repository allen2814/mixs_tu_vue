<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info'">
          <div class="text-left">
            <div>
              <span class="text-gray-400">支付方式: </span>
              <span class="text-purple-500">{{ paytype[record.paytype] }}</span>
            </div>
            <div>
              <span class="text-gray-400">支付来源: </span>
              <span class="text-teal-500">{{ site[record.site] }} </span>
            </div>
            <div>
              <span class="text-gray-400">支付类型: </span>
              <span class="text-blue-500">{{ chargetype[record.chargetype] }} </span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'user'">
          <div class="text-left">
            <div>
              <span class="text-gray-400">用户ID: </span>
              <span class="text-pink-500">{{ record.userid }}</span>
            </div>
            <div>
              <span class="text-gray-400">用户昵称: </span>
              <span class="text-amber-500">{{ record.user.nickname }}</span>
            </div>
            <div>
              <span class="text-gray-400">绑定手机号: </span>
              <span class="text-amber-500">{{ record.user.auth.identifier }}</span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'money'">
          <div class="text-left">
            <div>
              <span class="text-gray-400">充值金额: </span>
              <span class="text-red-500">{{ (record.money / 100).toFixed(2) }}</span>
            </div>
            <div>
              <span class="text-gray-400">蜜币: </span>
              <span class="text-amber-500">{{ record.egold }}</span>
            </div>
            <div>
              <span class="text-gray-400">代金券: </span>
              <span class="text-amber-500">{{ record.esilver }}</span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'time'">
          <div class="text-left">
            <div>
              <span class="text-gray-400">下单时间: </span>
              <span>{{ record.addtime }}</span>
            </div>
            <div v-show="record.status === 1">
              <span class="text-gray-400">支付时间: </span>
              <span>{{ record.paytime }}</span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { useTable } from '@/components/Table';
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { columns, search } from '@/views/order/finance/data';
  import { index } from '@/api/order/finance';

  const paytype = { 1: '微信公众号', 2: '微信扫码', 3: '支付宝', 4: '苹果内购' };
  const site = { 6: 'Android', 7: 'IOS' };
  const chargetype = {
    1: '蜜币',
    2: '包月',
    3: '培训',
    4: '分销加盟',
    5: '小额支付',
    21: '小年年卡',
    22: '大年年卡',
    23: '短篇年卡',
    24: '灵异年卡',
    30: '有声包月',
    31: '有声连续包月',
    32: '充值任意金额',
  };

  const [registerTable] = useTable({
    title: '订单列表',
    columns,
    rowKey: 'chargeid',
    api: index,
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      baseColProps: { span: 6 },
      labelWidth: 100,
      schemas: search,
      fieldMapToTime: [
        ['addtime', ['addStartTime', 'addEndTime'], 'timestamp'],
        ['paytime', ['payStartTime', 'payEndTime'], 'timestamp'],
      ],
    },
    defSort: {
      orderBy: 'chargeid',
      orderType: 'desc',
    },
  });
</script>
<style scoped lang="less"></style>
