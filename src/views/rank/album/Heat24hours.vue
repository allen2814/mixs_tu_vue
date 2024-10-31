<script setup lang="ts">
  import { xAxis24hour } from '@/utils/const';
  import HeatEcharts from './HeatEcharts.vue';

  const seriesData = [
    820, 932, 901, 934, 1290, 1330, 1320, 1100, 1150, 1170, 1200, 1230, 1210, 1300, 1400, 1500,
    1600, 1700, 1800, 820, 820, 820, 820, 900,
  ];
</script>

<template>
  <HeatEcharts :xAxisData="xAxis24hour" :seriesData="seriesData" :title="'24小时'" />
</template>
