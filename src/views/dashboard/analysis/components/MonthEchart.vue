<template>
  <Card>
    <div ref="chartRef" class="w-full h-350px"></div>
  </Card>
</template>
<script setup lang="ts">
  import { basicProps } from '@/views/dashboard/analysis/components/props';
  import { onMounted, Ref, ref } from 'vue';
  import { useECharts } from '@/hooks/web/useECharts';
  import { Card } from 'ant-design-vue';
  import { echarts } from '@/api/dashboard/month';

  defineProps({
    ...basicProps,
  });

  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);

  onMounted(async () => {
    const data = await echarts();
    // @ts-ignore
    await setOptions({
      title: {
        text: '连续包月数据',
      },
      tooltip: {
        trigger: 'axis',
        valueFormatter: (value) => value,
      },
      legend: {
        data: ['当日预计流水', '当日实际流水', '当日总流水', '当日总毛利'],
      },
      grid: {
        left: '3%',
        right: '3%',
      },
      dataZoom: [
        {
          start: 25,
          end: 75,
        },
      ],
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.dateArr,
        splitLine: {
          show: true,
          lineStyle: {
            width: 1,
            type: 'solid',
            color: 'rgba(226,226,226,0.5)',
          },
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: [
        {
          type: 'value',
          splitNumber: 4,
          axisTick: {
            show: false,
          },
          splitArea: {
            show: true,
            areaStyle: {
              color: ['rgba(255,255,255,0.2)', 'rgba(226,226,226,0.2)'],
            },
          },
        },
      ],
      series: [
        {
          name: '当日预计流水',
          smooth: true,
          data: data.estimate,
          type: 'line',
        },
        {
          name: '当日实际流水',
          smooth: true,
          data: data.vip,
          type: 'line',
        },
        {
          name: '当日总流水',
          smooth: true,
          data: data.actual,
          type: 'line',
        },
        {
          name: '当日总毛利',
          smooth: true,
          data: data.earnings,
          type: 'line',
        },
      ],
    });
  });
</script>
