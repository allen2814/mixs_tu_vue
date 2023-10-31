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
          <CountTo :startVal="1" :endVal="item.value" class="text-2xl" />
          <Icon :icon="item.icon" :size="40" />
        </div>
      </Card>
    </template>
  </div>
  <Card size="small" class="w-full mt-4" title="追剧量详情">
    <StatLine
      height="50vh"
      :category="category"
      :lineData="lineData"
      lineName="追剧量"
      v-if="category"
    />
  </Card>
</template>
<script lang="ts" setup>
  import { CountTo } from '/@/components/CountTo/index';
  import Icon from '@/components/Icon/Icon.vue';
  import { Tag, Card } from 'ant-design-vue';
  import StatLine from '@/views/audio/novel/components/StatLine.vue';
  import { onMounted, ref } from 'vue';
  import { followStat } from '@/api/audio/stat';

  const props = defineProps({ id: String });
  const growCardList = ref();
  const category = ref();
  const lineData = ref();
  onMounted(() => {
    followStat(<string>props.id).then((res) => {
      growCardList.value = res.card;
      category.value = res.chart.date;
      lineData.value = res.chart.total;
    });
  });
</script>
