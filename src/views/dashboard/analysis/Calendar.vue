<template>
  <div class="p-2">
    <Calendar @panel-change="handlePanelChange" @select="handleSelect">
      <template #dateCellRender="{ current }">
        <div class="text-center" v-if="getListData(current)">
          <div>
            <span class="text-gray-400">包月金额: </span>
            <span class="whitespace-pre-wrap">{{ getListData(current).actual_money }}</span>
          </div>
          <div>
            <span class="text-gray-400">SVIP: </span>
            <span class="whitespace-pre-wrap">{{ getListData(current).svip_money }}</span>
          </div>
          <div>
            <span class="text-gray-400">VIP: </span>
            <span class="whitespace-pre-wrap">{{ getListData(current).vip_money }}</span>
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
    console.log('panelChange', value.year(), value.month(), mode);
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
