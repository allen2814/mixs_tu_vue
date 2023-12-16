<template>
  <div class="md:flex">
    <template v-for="(item, index) in growCardList" :key="item.title">
      <Card
        size="small"
        class="md:w-1/4 w-full !md:mt-0"
        :class="{ '!md:mr-4': index + 1 < 4, '!mt-4': index > 0 }"
      >
        <template #extra>
          <Tag :color="item.color">{{ item.action }}</Tag>
        </template>

        <div class="py-4 px-4 flex justify-between items-center">
          <CountTo prefix="单订:" :color="'#f39800'" :endVal="item.value" />
          <CountTo prefix="V订:" :color="'#409EFF'" :endVal="item.v" />
          <Icon :icon="item.icon" :size="40" />
        </div>
      </Card>
    </template>
  </div>
  <Card size="small" class="w-full mt-4" title="订阅量详情">
    <template #extra>
      <a-button @click="handleClick" color="warning">查看详情</a-button>
    </template>
    <StatEchart
      height="50vh"
      :category="category"
      :lineData="lineData"
      :linevData="linevData"
      lineName="追剧量"
      v-if="category"
    />
  </Card>
</template>
<script lang="ts" setup>
  import { CountTo } from '@/components/CountTo';
  import Icon from '@/components/Icon/Icon.vue';
  import { Tag, Card } from 'ant-design-vue';
  import { onMounted, ref } from 'vue';
  import { subStat } from '@/api/audio/stat';
  import StatEchart from '@/views/audio/novel/components/StatEchart.vue';
  import { useGo } from '@/hooks/web/usePage';

  const props = defineProps({ id: String });
  const growCardList = ref();
  const category = ref();
  const lineData = ref();
  const linevData = ref();

  const go = useGo();

  onMounted(() => {
    subStat(<string>props.id).then((res: any) => {
      growCardList.value = res.card;
      category.value = res.chart.date;
      lineData.value = res.chart.total.t;
      linevData.value = res.chart.total.v;
    });
  });

  function handleClick() {
    go(`/settlement/sub/${props.id}`);
  }
</script>
