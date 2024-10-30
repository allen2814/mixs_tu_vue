<template>
  <div class="p-2">
    <Calendar @panel-change="handlePanelChange" @select="handleSelect" class="aaa">
      <template #dateCellRender="{ current }">
        <div
          class="text-center paymentCalendar"
          v-if="getListData(current)"
          :class="{ changeRed: Number(getListData(current).is_change) > 0 }"
        >
          <div>
            <span class="text-gray-500">包月金额: </span>
            <span class="whitespace-pre-wrap">{{ getListData(current).actual_money }}</span>
          </div>
          <div class="paymentCalendar">
            <div class="text-gray-500">SVIP: </div>
            <div class="whitespace-pre-wrap">增：{{ getListData(current).svip_total }}</div>
            <div class="whitespace-pre-wrap">失：{{ getListData(current).svip_cancel ?? 0 }}</div>
            <div class="whitespace-pre-wrap"
              >存：{{ getListData(current).svip_retention ?? 0 }}</div
            >
          </div>
          <div class="paymentCalendar">
            <div class="text-gray-500">VIP: </div>
            <div class="whitespace-pre-wrap">增：{{ getListData(current).vip_total }}</div>
            <div class="whitespace-pre-wrap">失：{{ getListData(current).vip_cancel ?? 0 }}</div>
            <div class="whitespace-pre-wrap">存：{{ getListData(current).vip_retention ?? 0 }}</div>
          </div>
        </div>
      </template>
    </Calendar>
  </div>
</template>

<script setup lang="ts">
  import { Calendar } from 'ant-design-vue';
  import dayjs, { Dayjs } from 'dayjs';
  import { onMounted, ref } from 'vue';
  import { calendarData } from '@/api/dashboard/calendar';

  const data = ref([]);
  onMounted(async () => {
    data.value = await calendarData();
  });
  async function handlePanelChange(value: dayjs, mode) {
    data.value = await calendarData({ month: value.month() + 1, year: value.year() });
  }

  function handleSelect(e, m) {
    console.log('select', e.month(), m);
  }
  function getListData(e: Dayjs) {
    const d = data.value;
    const month = e.month() + 1;
    const day = e.date();
    //拼接month day
    const date = String(month) + String(day);
    const dd = Number(date);
    return d[dd];
  }
</script>

<style lang="less">
  .ant-picker-calendar-date-content {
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
</style>
