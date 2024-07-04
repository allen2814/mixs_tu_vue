<template>
  <Card title="用户占比">
    <div ref="chartRef" class="w-full h-300px"></div>
  </Card>
</template>
<script lang="ts" setup>
  import { onMounted, Ref, ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import { useECharts } from '@/hooks/web/useECharts';
  import { pie } from '@/api/dashboard/analysis';

  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);

  onMounted(async () => {
    const data = await pie();
    await setOptions({
      tooltip: {
        trigger: 'item',
      },
      series: [
        {
          name: '用户占比',
          type: 'pie',
          radius: '80%',
          center: ['50%', '50%'],
          data: data,
          roseType: 'radius',
          animationType: 'scale',
          animationEasing: 'exponentialInOut',
          animationDelay: function () {
            return Math.random() * 400;
          },
        },
      ],
    });
  });
</script>
