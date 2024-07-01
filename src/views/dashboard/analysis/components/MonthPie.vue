<template>
  <Card>
    <div ref="chartRef" class="w-full h-300px"></div>
  </Card>
</template>
<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import { onMounted, Ref, ref } from 'vue';
  import { useECharts } from '@/hooks/web/useECharts';

  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);
  onMounted(() => {
    const option = {
      tooltip: {
        trigger: 'item',
      },
      legend: {
        top: 'bottom',
      },
      series: [
        {
          name: 'Access From',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: 'center',
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: 'bold',
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 1048, name: 'Android' },
            { value: 735, name: 'IOS' },
          ],
        },
      ],
    };

    setOptions(option);
  });
</script>
