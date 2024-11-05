<script setup lang="ts">
  import { Ref, ref, watch } from 'vue';
  import { useECharts } from '@/hooks/web/useECharts';

  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);
  const { title, echartData } = defineProps<{
    title: string;
    echartData: {
      xAxis: number[];
      yAxis: number[];
    };
  }>();
  watch(
    () => echartData,
    (newData) => {
      setOptions({
        title: {
          text: `${title ?? ''}折线图`,
        },
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          data: ['数据'],
        },
        grid: {
          left: '1%',
          right: '8%',
          bottom: '10%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: newData?.xAxis,
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            name: '热度值',
            type: 'line',
            stack: '总量',
            smooth: true,
            data: newData?.yAxis,
          },
        ],
      });
    },
    { deep: true },
  );
</script>

<template>
  <div ref="chartRef" class="w-full h-350px"></div>
</template>
