<script setup lang="ts">
  import { xAxis7day } from '@/utils/const';
  import HeatEcharts from './HeatEcharts.vue';

  const seriesData = [820, 932, 901, 934, 1290, 1330, 1320];
</script>

<template>
  <HeatEcharts :xAxisData="xAxis7day" :seriesData="seriesData" :title="'7日'" />
</template>
