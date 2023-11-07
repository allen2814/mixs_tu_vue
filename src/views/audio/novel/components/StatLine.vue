<template>
  <div ref="chartRef" :style="{ height, width }"></div>
</template>

<script setup lang="ts">
  import { onMounted, PropType, ref, Ref } from 'vue';
  import { useECharts } from '/@/hooks/web/useECharts';

  const props = defineProps({
    width: {
      type: String as PropType<string>,
      default: '100%',
    },
    height: {
      type: String as PropType<string>,
      default: 'calc(100vh - 78px)',
    },
    category: {
      type: [String],
    },
    lineData: {
      type: [Number],
    },
    lineName: {
      type: String,
    },
  });
  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);

  setOptions({
    // backgroundColor: '#0f375f',
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: [props.lineName],
      textStyle: {
        color: '#ccc',
      },
    },
    xAxis: {
      data: props.category,
      axisLine: {
        lineStyle: {
          color: '#ccc',
        },
      },
    },
    yAxis: {
      splitLine: { show: false },
      axisLine: {
        lineStyle: {
          color: '#ccc',
        },
      },
    },
    series: [
      {
        name: props.lineName,
        type: 'line',
        smooth: true,
        data: props.lineData,
      },
    ],
  });
</script>
