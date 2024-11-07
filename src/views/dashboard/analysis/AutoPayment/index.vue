<template>
  <div class="p-2">
    <Card hoverable>
      <template #title>
        <div class="titleContent">SVIP： <span class="SVIPColor"></span></div>
        <div class="titleContent">VIP： <span class="VIPColor"></span></div>
        <div class="titleContent">当日有取消：<span class="changeColor"></span></div>
      </template>
      <Calendar
        @select="handleSelect"
        mode="month"
        :validRange="[
          // 开始日期, 结束日期
          dayjs().startOf('month'), // 本月第一天
          dayjs().endOf('month'), // 本月最后一天
        ]"
      >
        <template #dateCellRender="{ current }">
          <Card
            :class="{ backgroundColor: !!getListData(current)?.is_change }"
            v-if="getListData(current)"
          >
            <template #title v-if="getListData(current)">
              <span style="color: #9ca3af" class="payMentGridTitle">
                包月金额：{{ (getListData(current)?.actual_money / 100).toFixed(2) }}
              </span>
            </template>
            <Grid :hoverable="false" :class="['svip', 'itemConten']">
              <span :class="['itemComment']">增</span>
              <span class="payMentGridTitle">{{ getListData(current)?.svip_total ?? 0 }}</span>
            </Grid>
            <Grid :hoverable="false" :class="['svip', 'itemConten']">
              <span :class="['itemComment']">失</span>
              <span class="payMentGridTitle">{{ getListData(current)?.svip_cancel ?? 0 }}</span>
            </Grid>
            <Grid :hoverable="false" :class="['svip', 'itemConten']">
              <span :class="['itemComment']">存</span>
              <span style="font-weight: 700">{{ getListData(current)?.svip_retention ?? 0 }}</span>
            </Grid>
            <Grid :hoverable="false" :class="['vip', 'itemConten']">
              <span :class="['itemComment']">增</span>
              <span class="payMentGridTitle">{{ getListData(current)?.vip_total ?? 0 }}</span>
            </Grid>
            <Grid :hoverable="false" :class="['vip', 'itemConten']">
              <span :class="['itemComment']">失</span>
              <span class="payMentGridTitle">{{ getListData(current)?.vip_cancel ?? 0 }}</span>
            </Grid>
            <Grid :hoverable="false" :class="['vip', 'itemConten']">
              <span :class="['itemComment']">存</span>
              <span style="font-weight: 700">{{ getListData(current)?.vip_retention ?? 0 }}</span>
            </Grid>
          </Card>
        </template>
      </Calendar>
    </Card>
    <BasicDrawer @register="registerDrawer" width="60%" title="详情">
      <Card>
        <BasicTable @register="registerTable" />
      </Card>
    </BasicDrawer>
  </div>
</template>

<script setup lang="ts">
  import { Calendar, Card } from 'ant-design-vue';
  import dayjs, { Dayjs } from 'dayjs';
  import { onMounted, ref } from 'vue';
  import { autoPayment, autoPaymentDetail } from '@/api/dashboard/autopayment';
  import { useTable, BasicTable } from '@/components/Table';
  import { useDrawer, BasicDrawer } from '@/components/Drawer';
  import { columns } from '../data';

  const { Grid } = Card;

  const data = ref([]) as any;
  const dataSource = ref([]) as any;
  onMounted(async () => {
    data.value = await autoPayment();
  });
  const [registerDrawer, { openDrawer }] = useDrawer();
  const handleSelect = async (e) => {
    openDrawer();
    dataSource.value = await autoPaymentDetail({
      day: e.date(),
    });
  };
  function getListData(e: Dayjs) {
    const d = data.value;
    const month = e.month() + 1;
    const day = e.date();
    //拼接month day
    const date = String(month) + String(day);
    const dd = Number(date);
    return d[dd];
  }
  const [registerTable] = useTable({
    showIndexColumn: false,
    columns,
    dataSource: dataSource,
    striped: false,
    customRow: (record) => {
      const style: {
        backgroundColor: string;
      } = { backgroundColor: '' };

      if (record.is_change > 0) {
        style.backgroundColor = '#eccfc9';
      }
      return {
        style,
      };
    },
  });
</script>
<style lang="less" scoped>
  // 定义变量
  @svipCol: #e7d794;
  @vipCol: #fdefb8;
  @titleCol: #6d737c;
  @changeCol: rgba(199, 53, 27, 0.199);
  @width: 35px;
  @height: 15px;

  /deep/ .ant-picker-calendar-date-content {
    height: auto !important;
  }

  .changeRed {
    background-color: rgb(255 0 0 / 35%);
  }

  .paymentCalendar {
    display: flex;
    flex-direction: column;
    align-items: baseline;
    min-height: auto; // 允许自动调整高度
    overflow: visible; // 确保内容溢出时可见
  }

  .changeColor {
    width: @width;
    height: @height;
    background-color: @changeCol;
  }

  .backgroundColor {
    background-color: @changeCol;
  }

  .titleContent {
    display: flex;
    align-items: center;
  }

  .itemConten {
    position: relative;
    width: 33.3333%;
    text-align: center;

    &.svip {
      background-color: @svipCol;
    }

    &.vip {
      background-color: @vipCol;
    }

    .itemComment {
      position: absolute;
      top: 1px;
      right: 1px;
      border-radius: 0;
      color: @titleCol;
    }
  }

  .SVIPColor {
    width: @width;
    height: @height;
    background-color: @svipCol;
  }

  .VIPColor {
    width: @width;
    height: @height;
    background-color: @vipCol;
  }

  .payMentGrid {
    width: 19%;
    margin: 5px;
    border-radius: 15px;
    text-align: center;
  }

  .payMentGridTitle {
    color: @titleCol;
  }
</style>
