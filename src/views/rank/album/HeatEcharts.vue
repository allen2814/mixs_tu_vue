<script setup lang="ts">
  import { onMounted, Ref, ref } from 'vue';
  import { useECharts } from '@/hooks/web/useECharts';

  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);
  const { title, seriesData, xAxisData } = defineProps<{
    xAxisData: string[];
    seriesData: number[];
    title: string;
  }>();

  onMounted(async () => {
    setOptions({
      title: {
        text: `${title}折线图`,
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: ['数据'],
      },
      grid: {
        left: '3%',
        right: '3%',
        bottom: '10%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: xAxisData,
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: '热度值',
          type: 'line',
          stack: '总量',
          data: seriesData,
        },
      ],
    });
  });
</script>

<template>
  <div ref="chartRef" class="w-full h-350px"></div>
</template>
