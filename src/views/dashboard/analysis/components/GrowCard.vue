<template>
  <Card :tabList="TabList" @tab-change="tabChange">
    <div class="md:flex">
      <template v-for="(item, index) in growCardList" :key="item.title">
        <Card
          size="small"
          :loading="loading"
          :title="item.title"
          class="md:w-1/4 w-full !md:mt-0"
          :class="{ '!md:mr-4': index + 1 < 4, '!mt-4': index > 0 }"
        >
          <div class="py-4 px-4 flex justify-between items-center">
            <span v-if="index === 0"
              >站点：
              <CountTo
                :startVal="0"
                :endVal="item.value"
                class="text-2xl"
                :decimals="item.decimals"
              />
            </span>
            <CountTo
              v-else
              :startVal="0"
              :endVal="item.value"
              class="text-2xl"
              :decimals="item.decimals"
            />
            <template v-if="index === 0">
              <span>友盟：<CountTo :startVal="0" :endVal="item.umeng" class="text-2xl" /></span>
              <span
                >回归：<CountTo :startVal="0" :endVal="item.umeng - item.value" class="text-2xl"
              /></span>
            </template>
            <Icon :icon="item.icon" :size="40" />
          </div>
        </Card>
      </template>
    </div>
  </Card>
</template>
<script lang="ts" setup>
  import { CountTo } from '@/components/CountTo';
  import Icon from '@/components/Icon/Icon.vue';
  import { Card } from 'ant-design-vue';
  import { onMounted, reactive } from 'vue';
  import { index } from '@/api/dashboard/analysis';

  defineProps({
    loading: {
      type: Boolean,
    },
  });

  onMounted(() => {
    tabChange('day');
  });

  const TabList = [
    {
      key: 'day',
      tab: '当日',
    },
    {
      key: 'week',
      tab: '本周',
    },
    {
      key: 'month',
      tab: '本月',
    },
    {
      key: 'all',
      tab: '汇总',
    },
  ];

  const growCardList = reactive([
    {
      title: '新增用户',
      icon: 'visit-count|svg',
      value: 0,
      decimals: 0,
      umeng: 0,
    },
    {
      title: '活跃用户',
      icon: 'total-sales|svg',
      value: 0,
      decimals: 0,
    },
    {
      title: '订单数',
      icon: 'download-count|svg',
      value: 0,
      decimals: 0,
    },
    {
      title: '订单额',
      icon: 'transaction|svg',
      value: 0,
      decimals: 2,
    },
  ]);
  async function tabChange(e) {
    const growData = await index(e);
    //循环替换growCardList的value值
    growCardList.forEach((item, index) => {
      item.value = growData[index];
      item.umeng = growData[4];
    });
  }
</script>
