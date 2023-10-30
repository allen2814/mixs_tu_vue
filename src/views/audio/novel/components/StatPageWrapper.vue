<template>
  <PageWrapper :title="title" :contentFullHeight="true">
    <Card
      :tab-list="tabListTitle"
      v-bind="$attrs"
      :active-tab-key="activeKey"
      @tab-change="onTabChange"
    >
      <p v-if="activeKey === 'tab1'">
        <ReadStat />
      </p>
      <p v-if="activeKey === 'tab2'"> </p>
      <p v-if="activeKey === 'tab3'"> </p>
    </Card>
  </PageWrapper>
</template>
<script setup lang="ts">
  import { PageWrapper } from '/@/components/Page';
  import { Card } from 'ant-design-vue';
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { novelDetail } from '@/api/audio/novel';
  import ReadStat from '@/views/audio/novel/components/ReadStat.vue';

  const route = useRoute();
  const title = ref();
  const activeKey = ref('tab1');

  onMounted(() => {
    const id = route.params?.id;
    detail(id);
  });

  const tabListTitle = [
    {
      key: 'tab1',
      tab: '播放量',
    },
    {
      key: 'tab2',
      tab: '追剧量',
    },
    {
      key: 'tab3',
      tab: '销售量',
    },
  ];

  function onTabChange(key) {
    activeKey.value = key;
  }

  function detail(id: string) {
    novelDetail(id, { select: 'articlename' }).then((res) => {
      title.value = res.articlename;
    });
  }
</script>
